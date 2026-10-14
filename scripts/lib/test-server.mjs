import { createServer, preview } from 'vite';

/** Each browser suite owns its server and closes it, with no fixed-port dependency. */
export async function startTestServer() {
  const production = process.argv.includes('--production');
  const server = production
    ? await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
    : await createServer({
        server: { host: '127.0.0.1', port: 0, open: false },
        logLevel: 'error',
      });
  if (!production) await server.listen();
  return {
    url: server.resolvedUrls.local[0],
    close: () =>
      production
        ? new Promise((resolve, reject) =>
            server.httpServer.close((error) => (error ? reject(error) : resolve())),
          )
        : server.close(),
  };
}
