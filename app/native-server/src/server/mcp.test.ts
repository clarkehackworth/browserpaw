import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer, type Server as HttpServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { NativeMessagingHost } from '../native-messaging-host';

const home = mkdtempSync(join(tmpdir(), 'browserpaw-mcp-'));
process.env.BROWSERPAW_HOME = home;

type Send = (payload: any, type: string, timeout: number, signal?: AbortSignal) => Promise<any>;
const extension = jest.fn<Send>();
jest.mock('../native-messaging-host', () => ({
  __esModule: true,
  default: {
    isConnected: true,
    sendRequestToExtensionAndWait: (...args: Parameters<Send>) => extension(...args),
  },
}));

// Loaded after the environment and mock are in place.
const { Server, getBridgeToken } = require('./index') as typeof import('./index');
const host = require('../native-messaging-host').default as NativeMessagingHost;
const { MCP_TOOLS } = require('./mcp') as typeof import('./mcp');

const done = (data: unknown = { ok: 1 }) => ({
  status: 'success',
  data: { content: [{ type: 'text', text: JSON.stringify(data) }], isError: false },
});

describe('/mcp and /url-policy', () => {
  let server: InstanceType<typeof Server>;
  let session: string;
  let nextId = 1;

  const http = (path: string, init: RequestInit & { token?: string } = {}) =>
    fetch(`http://127.0.0.1:${server.port}${path}`, {
      ...init,
      headers: { 'x-browserpaw-token': init.token ?? getBridgeToken(), ...init.headers },
    });
  const rpc = async (method: string, params?: unknown, id: number | undefined = nextId++) => {
    const response = await http('/mcp', {
      method: 'POST',
      headers: { 'mcp-session-id': session },
      body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
    });
    const body = await response.text();
    return { response, body: body ? JSON.parse(body) : undefined };
  };
  const call = (name: string, args: unknown, id?: number) =>
    rpc('tools/call', { name, arguments: args }, id);

  beforeEach(async () => {
    extension.mockReset().mockImplementation(async () => done());
    server = new Server();
    await server.start(0, host);
    session = '';
    const { response } = await rpc('initialize', { protocolVersion: '2025-06-18' });
    session = response.headers.get('mcp-session-id')!;
  });
  afterEach(async () => {
    await server.stop();
  });

  it('describes every tool and hides host file paths', async () => {
    const { body } = await rpc('tools/list');
    expect(body.result.tools.length).toBe(MCP_TOOLS.length);
    for (const tool of body.result.tools) {
      expect(tool.description).not.toBe(tool.name);
      expect(tool.inputSchema.properties).not.toHaveProperty('outputPath');
    }
  });

  it('requires the bridge token and a live session', async () => {
    expect((await http('/mcp', { method: 'POST', token: 'a'.repeat(64) })).status).toBe(401);
    session = 'gone';
    const { response, body } = await call('chrome_read_dom', {});
    expect(response.status).toBe(404);
    expect(body.error.message).toMatch(/MCP session ID/);
    expect(extension).not.toHaveBeenCalled();
  });

  it('forwards calls with the caller identity and its tab affinity', async () => {
    const { body } = await call('chrome_read_dom', {
      tabId: 5,
      sessionId: 'spoofed',
      _meta: { mcp: { principal: 'alice', sessionId: 's1' } },
    });
    expect(body.result.isError).toBeFalsy();
    expect(extension.mock.calls[0][0]).toMatchObject({
      name: 'chrome_read_dom',
      args: {
        tabId: 5,
        sessionId: 's1',
        _meta: { mcp: { principal: 'alice', sessionId: 's1' } },
      },
    });
  });

  it('attributes the calls a task makes to its caller', async () => {
    await call('chrome_task', {
      action: 'start',
      name: 't',
      url: 'https://example.com/',
      _meta: { mcp: { principal: 'bob', sessionId: null } },
    });
    const { body } = await call('chrome_task', { action: 'list' });
    const { tasks } = JSON.parse(body.result.content[0].text);
    await call('chrome_task', {
      action: 'open',
      taskId: tasks[0].id,
      url: 'https://example.com/',
      _meta: { mcp: { principal: 'bob', sessionId: null } },
    });
    const calls = extension.mock.calls.filter(([, type]) => type === 'call_tool');
    expect(calls.length).toBeGreaterThan(0);
    for (const [payload] of calls) expect(payload.args._meta.mcp.principal).toBe('bob');
  });

  it('refuses unknown tools and arguments without reaching the browser', async () => {
    expect((await call('nope', {})).body.error.message).toMatch(/Unknown tool/);
    const { body } = await call('chrome_debug', { action: 'pdf', outputPath: '/home/x/.bashrc' });
    expect(body.result.isError).toBe(true);
    expect(body.result.content[0].text).toMatch(/Unknown argument.*outputPath/);
    expect(extension).not.toHaveBeenCalled();
  });

  it('runs calls on one tab one at a time, and other tabs in parallel', async () => {
    const running = new Set<number>();
    let sameTab = false;
    let parallel = false;
    extension.mockImplementation(async ({ args }) => {
      sameTab ||= running.has(args.tabId);
      parallel ||= running.size > 0;
      running.add(args.tabId);
      await new Promise((resolve) => setTimeout(resolve, 60));
      running.delete(args.tabId);
      return done();
    });
    const results = await Promise.all([1, 1, 2].map((tabId) => call('chrome_read_dom', { tabId })));
    for (const { body } of results) expect(body.result.isError).toBeFalsy();
    expect({ sameTab, parallel }).toEqual({ sameTab: false, parallel: true });
  });

  it('cancels a running call', async () => {
    const aborted = new Promise<void>((resolve) => {
      extension.mockImplementation(
        (_payload, _type, _timeout, signal) =>
          new Promise((_, reject) => {
            signal!.addEventListener('abort', () => {
              resolve();
              reject(new Error('cancelled'));
            });
          }),
      );
    });
    const pending = call('chrome_read_dom', { tabId: 9 }, 777);
    while (!extension.mock.calls.length) await new Promise((resolve) => setTimeout(resolve, 5));
    await http('/mcp', {
      method: 'POST',
      headers: { 'mcp-session-id': session },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'notifications/cancelled',
        params: { requestId: 777 },
      }),
    });
    await aborted;
    expect((await pending).body.result.isError).toBe(true);
  });

  it('relays the URL policy and never lists it as a tool', async () => {
    extension.mockImplementation(async (payload, type) => ({ status: 'success', type, payload }));
    const put = await http('/url-policy', { method: 'PUT', body: JSON.stringify({ rev: 3 }) });
    expect(await put.json()).toMatchObject({ type: 'url_policy_set', payload: { rev: 3 } });
    const header = await http('/url-policy/auth-header', { method: 'PUT', body: '{"value":null}' });
    expect(await header.json()).toMatchObject({
      type: 'url_policy_auth_header',
      payload: { value: null },
    });
    const events = await http('/url-policy/events?after=7&epoch=e&limit=5');
    expect(await events.json()).toMatchObject({
      type: 'url_policy_events',
      payload: { after: '7', epoch: 'e', limit: '5' },
    });
    expect((await http('/url-policy', { method: 'PUT', body: '{}', token: 'x' })).status).toBe(401);
    expect(MCP_TOOLS.filter((tool) => /policy/.test(tool.name))).toEqual([]);
  });
});

describe('port range', () => {
  it('moves to the next free port when another profile holds the default one', async () => {
    const holders: HttpServer[] = [];
    const listen = (port: number) =>
      new Promise<boolean>((resolve) => {
        const holder = createServer();
        holder.once('error', () => resolve(false));
        holder.listen(port, '127.0.0.1', () => resolve(Boolean(holders.push(holder))));
      });
    await listen(12307); // already taken by a real host is just as good
    const server = new Server();
    try {
      await server.start(12307, host);
      expect(server.port).toBeGreaterThan(12307);
      expect(server.port).toBeLessThanOrEqual(12317);
      expect(server.requestedPort).toBe(12307);
    } finally {
      await server.stop();
      for (const holder of holders) holder.close();
      rmSync(home, { recursive: true, force: true });
    }
  });
});
