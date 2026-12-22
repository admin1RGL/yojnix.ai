import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { POST } from './dist-server/invite.js'

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist')
const port = process.env.PORT || 3000

const app = express()

// api/invite.ts, bundled by `npm run build`.
app.post('/api/invite', express.text({ type: () => true, limit: '10kb' }), async (req, res) => {
  const response = await POST(
    new Request('http://localhost/api/invite', { method: 'POST', body: req.body || '' }),
  )
  res.status(response.status).type('json').send(await response.text())
})

app.use(express.static(dist))
app.get('/{*path}', (_req, res) => res.sendFile('index.html', { root: dist }))

app.listen(port, '0.0.0.0', (err) => {
  if (err) throw err
  console.log(`Listening on http://0.0.0.0:${port}`)
})
