import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { appRouter, createContext, type Env } from './trpc';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return fetchRequestHandler({
      endpoint: '/trpc',
      req: request,
      router: appRouter,
      createContext: (opts) => createContext({ ...opts, env }),
    });
  },
};
