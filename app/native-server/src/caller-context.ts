import { AsyncLocalStorage } from 'node:async_hooks';

/** Fork: the MControlProgram user behind the current /mcp call, for URL-policy attribution. */
export interface Caller {
  principal: string | null;
  sessionId: string | null;
}

/** Set once per /mcp call, so tool calls made on its behalf by tasks and skills are attributed too. */
export const callerContext = new AsyncLocalStorage<Caller | undefined>();
