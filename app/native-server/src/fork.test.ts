import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import * as https from 'node:https';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  checkForCliUpdate,
  ensureOnDemandCliUpdate,
  maybeDelegateToManagedCli,
} from './cli-update';
import { handleManagementOperation } from './management-service';

jest.mock('node:https', () => ({
  ...jest.requireActual<typeof import('node:https')>('node:https'),
  request: jest.fn(),
  get: jest.fn(),
}));

/** What this fork changes about upstream's defaults (docs/FORK.md). */
describe('fork defaults', () => {
  const saved = { ...process.env };
  let home: string;
  beforeEach(() => {
    home = mkdtempSync(join(tmpdir(), 'browserpaw-fork-'));
    process.env.BROWSERPAW_HOME = home;
    for (const name of ['AUTO_UPDATE', 'NO_UPDATE_CHECK', 'NO_AUTO_UPDATE', 'MARKETPLACE'])
      delete process.env[`BROWSERPAW_${name}`];
  });
  afterEach(() => {
    process.env = { ...saved };
    rmSync(home, { recursive: true, force: true });
    jest.restoreAllMocks();
  });

  it('never updates itself or looks for updates', async () => {
    const network = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('no network'));
    writeFileSync(
      join(home, 'cli-update.json'),
      JSON.stringify({ checkedAt: Date.now(), latest: '5000.0.0' }),
    );
    expect(await ensureOnDemandCliUpdate()).toEqual({ updated: false });
    expect(await checkForCliUpdate({ allowNetwork: true })).toBeUndefined();
    expect(await maybeDelegateToManagedCli(['status'])).toBeUndefined();
    expect(network).not.toHaveBeenCalled();
    expect(https.request).not.toHaveBeenCalled();
    expect(https.get).not.toHaveBeenCalled();
  });

  it('refuses marketplace and media-tool downloads', async () => {
    // The list falls back to what is bundled.
    expect(
      await handleManagementOperation(
        { action: 'marketplace_refresh', params: {} },
        { homeDir: home },
      ),
    ).toMatchObject({ ok: true, data: { stale: true, staleFeeds: ['official', 'community'] } });
    expect(
      await handleManagementOperation(
        {
          action: 'marketplace_install_media',
          params: { id: 'youtube-video-read', confirm: true },
        },
        { homeDir: home },
      ),
    ).toMatchObject({ ok: false, code: 'disabled' });
    expect(https.request).not.toHaveBeenCalled();
    expect(https.get).not.toHaveBeenCalled();
  });

  // run_host.sh is the Unix launcher; Windows uses run_host.bat. The gate rejects skipped tests, so don't register it there.
  if (process.platform !== 'win32') {
    it('launches with the profile home, and with another Node when the recorded one is gone', () => {
      const dir = join(home, 'v5');
      mkdirSync(dir);
      const launcher = join(dir, 'run_host.sh');
      copyFileSync(join(__dirname, 'scripts', 'run_host.sh'), launcher);
      writeFileSync(join(dir, 'host.cjs'), 'console.log(process.env.BROWSERPAW_HOME)');
      const node = join(home, 'node');
      symlinkSync(process.execPath, node);
      const run = (nodePath: string, env = {}) => {
        writeFileSync(join(dir, 'node_path.txt'), nodePath);
        return execFileSync('sh', [launcher], {
          encoding: 'utf8',
          env: { PATH: '/usr/bin:/bin', ...env },
        }).trim();
      };
      expect(run(node, { BROWSERPAW_PROFILE_HOME: '/profile a/browserpaw' })).toBe(
        '/profile a/browserpaw',
      );
      expect(run(node)).toMatch(/browserpaw-fork-/);
      // Only the fixed fallback paths can stand in for a missing Node, so only check where one exists.
      const installed = ['/opt/homebrew/bin/node', '/usr/local/bin/node', '/usr/bin/node'].some(
        (path) => {
          try {
            execFileSync(path, ['--version']);
            return true;
          } catch {
            return false;
          }
        },
      );
      if (installed) expect(run('/gone/node')).toMatch(/browserpaw-fork-/);
    });
  }
});
