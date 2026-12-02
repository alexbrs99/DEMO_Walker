const UNSUPPORTED_DISCOVERY_PATHS = new Set([
  '/.well-known/ard.json',
  '/.well-known/ai-catalog.json',
])

export default {
  async fetch(request, env) {
    const pathname = new URL(request.url).pathname

    if (UNSUPPORTED_DISCOVERY_PATHS.has(pathname)) {
      return new Response('Not Found\n', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      })
    }

    return env.ASSETS.fetch(request)
  },
}
