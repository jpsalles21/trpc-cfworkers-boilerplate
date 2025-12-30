import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';

export type Env = {
  // Define your Cloudflare bindings here
  // Example: DB: D1Database;
  // Example: KV: KVNamespace;
};

export const createContext = async (opts: FetchCreateContextFnOptions & { env: Env }) => {
  const { req, resHeaders, env } = opts;

  return {
    req,
    resHeaders,
    env,
    // Add auth, database connections, etc.
  };
};

export type Context = Awaited<ReturnType<typeof createContext>>;
