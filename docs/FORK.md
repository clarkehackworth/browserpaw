# Fork notes

This fork serves [MControlProgram](https://github.com/clarkehackworth/MControlProgram), its only consumer. It follows upstream [GoldenLoaf24h/browserpaw](https://github.com/GoldenLoaf24h/browserpaw) and adds as little as possible, so upstream merges stay small.

## What it adds

| Addition                                                                                                             | Where                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| MCP endpoint `POST /mcp` over the same dispatcher the CLI uses                                                       | `app/native-server/src/server/mcp.ts`                                          |
| Tool descriptions for `tools/list` (v5 has none)                                                                     | `app/native-server/src/server/mcp-docs.ts`                                     |
| Managed URL policy: routes `/url-policy`, `/url-policy/state`, `/url-policy/events`                                  | `dispatchUrlPolicy` in `app/native-server/src/server/index.ts`                 |
| Managed URL policy: enforcement, attribution and event log                                                           | `app/chrome-extension/entrypoints/background/url-policy.ts`                    |
| Bearer logins: route `/url-policy/auth-header` sends an Authorization header to named hosts until the browser closes | `setAuthHeader` in `app/chrome-extension/entrypoints/background/url-policy.ts` |
| Who called: carried from `/mcp` to every browser call, including those a task makes                                  | `app/native-server/src/caller-context.ts`                                      |
| Several browser profiles at once: a taken port moves to the next in 12307-12317                                      | `performStart` in `app/native-server/src/server/index.ts`                      |

All routes need the `x-browserpaw-token` header and a `Host` of `127.0.0.1:<port>`. The URL policy is deliberately not an MCP tool, so agents cannot change their own rules. Logging blocked requests needs the unpacked extension.

When upstream adds a browser tool, add its description to `mcp-docs.ts`; a test fails until you do.

## Environment

| Variable                   | Effect                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| `BROWSERPAW_PROFILE_HOME`  | Home the launcher uses instead of its own install directory. One host runs per home.       |
| `BROWSERPAW_AUTO_UPDATE=1` | Turns self-update on. It is off because it installs upstream's npm package over this fork. |
| `BROWSERPAW_MARKETPLACE=1` | Turns marketplace and media-tool downloads on. They fetch code outside the URL policy.     |

`webfetch` and `websearch` stay CLI-only for the same reason: they fetch from the host, not the browser.
