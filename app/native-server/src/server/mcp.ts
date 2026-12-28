import { randomUUID } from 'node:crypto';
import { CURRENT_VERSION, TOOL_SCHEMAS, type CallToolResult } from 'chrome-mcp-shared';
import { callerContext, type Caller } from '../caller-context';
import { handleBrowserCall } from '../browser-dispatch';
import { MCP_TOOL_DOCS } from './mcp-docs';

/**
 * Fork: a minimal MCP (Streamable HTTP, JSON responses only) endpoint for MControlProgram. Upstream v5
 * removed MCP; this only translates tools/list and tools/call to the dispatcher its CLI uses.
 */

type Fields = Record<string, any>;
export interface McpReply {
  status: number;
  body?: unknown;
  sessionId?: string;
}
/** Runs `operation` while holding the bridge's tab/task locks for this call. */
export type McpRunner = (
  tool: string,
  args: Fields,
  controller: AbortController,
  operation: () => Promise<CallToolResult>,
) => Promise<CallToolResult>;

const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const MAX_SESSIONS = 100;
/** Makes the host write to any path the caller names: fine for a local CLI, not for remote agents. */
const HIDDEN_ARGS = new Set(['outputPath']);

function describe(schema: Fields, docs: Record<string, string>, path = ''): Fields {
  const at = (key: string) => (path ? `${path}.${key}` : key);
  const out: Fields = { ...schema };
  if (path && docs[path]) out.description = docs[path];
  if (schema.properties)
    out.properties = Object.fromEntries(
      Object.entries(schema.properties as Fields)
        .filter(([key]) => path || !HIDDEN_ARGS.has(key))
        .map(([key, value]) => [key, describe(value, docs, at(key))]),
    );
  if (schema.items && !Array.isArray(schema.items))
    out.items = describe(schema.items, docs, at('[]'));
  return out;
}

export const MCP_TOOLS = TOOL_SCHEMAS.map((tool) => {
  const docs = MCP_TOOL_DOCS[tool.name];
  return {
    name: tool.name,
    description: docs?.description ?? tool.name,
    inputSchema: describe(tool.inputSchema as Fields, docs?.params ?? {}),
  };
});
const toolArgs = new Map(
  MCP_TOOLS.map((tool) => [tool.name, new Set(Object.keys(tool.inputSchema.properties ?? {}))]),
);

const text = (value: string): CallToolResult => ({
  content: [{ type: 'text', text: value }],
  isError: true,
});

function takeCaller(args: Fields): Caller | undefined {
  const caller = args._meta?.mcp;
  delete args._meta;
  if (!caller || typeof caller !== 'object') return undefined;
  return {
    principal: typeof caller.principal === 'string' ? caller.principal : null,
    sessionId: typeof caller.sessionId === 'string' ? caller.sessionId : null,
  };
}

export class McpEndpoint {
  /** Session id → calls in flight, by JSON-RPC id. */
  private readonly sessions = new Map<string, Map<unknown, AbortController>>();

  constructor(private readonly run: McpRunner) {}

  close(sessionId: unknown): boolean {
    const calls = this.sessions.get(String(sessionId));
    for (const controller of calls?.values() ?? []) controller.abort();
    return this.sessions.delete(String(sessionId));
  }

  async handle(message: Fields, sessionId: unknown, onClose: (abort: () => void) => void) {
    const { id, method, params } = message;
    const ok = (result: unknown): McpReply => ({
      status: 200,
      body: { jsonrpc: '2.0', id, result },
    });
    const fail = (status: number, code: number, reason: string): McpReply => ({
      status,
      body: { jsonrpc: '2.0', id: id ?? null, error: { code, message: reason } },
    });
    if (message.jsonrpc !== '2.0' || typeof method !== 'string')
      return fail(400, -32600, 'Expected a JSON-RPC 2.0 request.');

    if (method === 'initialize') {
      const session = randomUUID();
      if (this.sessions.size >= MAX_SESSIONS) {
        const idle = [...this.sessions].find(([, calls]) => !calls.size)?.[0];
        if (idle) this.sessions.delete(idle);
      }
      this.sessions.set(session, new Map());
      return {
        ...ok({
          protocolVersion: PROTOCOLS.includes(params?.protocolVersion)
            ? params.protocolVersion
            : PROTOCOLS[0],
          capabilities: { tools: {} },
          serverInfo: { name: 'browserpaw', version: CURRENT_VERSION },
        }),
        sessionId: session,
      };
    }

    // Sessions die with the host. The client must then reconnect, which re-pushes the URL policy.
    const calls = this.sessions.get(String(sessionId));
    if (!calls) return fail(404, -32001, 'Unknown or expired MCP session ID.');

    if (method === 'notifications/cancelled') calls.get(params?.requestId)?.abort();
    if (id === undefined || id === null) return { status: 202 };
    if (method === 'ping') return ok({});
    if (method === 'tools/list') return ok({ tools: MCP_TOOLS });
    if (method !== 'tools/call') return fail(200, -32601, `Method not found: ${method}`);

    const name = params?.name;
    const known = toolArgs.get(name);
    if (!known) return fail(200, -32602, `Unknown tool: ${String(name)}`);
    const args: Fields = { ...(params.arguments ?? {}) };
    const caller = takeCaller(args);
    const unknown = Object.keys(args).filter((key) => !known.has(key));
    if (unknown.length)
      return ok(
        text(
          `Unknown argument(s) for ${name}: ${unknown.join(', ')}. Accepted: ${[...known].join(', ')}.`,
        ),
      );
    // Tab affinity follows the agent, not a session name it makes up.
    delete args.sessionId;
    delete args.sessionContext;
    const affinity = caller?.sessionId ?? String(sessionId);

    if (calls.has(id)) return fail(400, -32600, 'Duplicate request ID.');
    const controller = new AbortController();
    calls.set(id, controller);
    onClose(() => controller.abort());
    try {
      return ok(
        await callerContext.run(caller, () =>
          this.run(name, args, controller, () =>
            handleBrowserCall(name, args, affinity, controller.signal),
          ),
        ),
      );
    } catch (error) {
      return ok(text(error instanceof Error ? error.message : String(error)));
    } finally {
      calls.delete(id);
    }
  }
}
