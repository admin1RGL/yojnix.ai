import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Serves api/invite.ts during `npm run dev`, as the host does in production. */
function inviteApi(): Plugin {
  return {
    name: 'invite-api',
    apply: 'serve',
    configureServer(server) {
      // Server-side only: without the VITE_ prefix these never reach the browser.
      const env = loadEnv(server.config.mode, server.config.root, ['RESEND_', 'INVITE_'])
      Object.assign(process.env, env)

      server.middlewares.use('/api/invite', async (req, res, next) => {
        if (req.method !== 'POST') return next()
        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const { POST } = await server.ssrLoadModule('/api/invite.ts')
          const response: Response = await POST(
            new Request('http://localhost/api/invite', {
              method: 'POST',
              body: Buffer.concat(chunks).toString(),
            }),
          )
          res.statusCode = response.status
          res.setHeader('Content-Type', 'application/json')
          res.end(await response.text())
        } catch (err) {
          next(err)
        }
      })
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), inviteApi()],
  // The server bundle (see `npm run build`) doesn't need the images.
  build: { copyPublicDir: !isSsrBuild },
}))
