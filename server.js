import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist')
const port = process.env.PORT || 3000

const app = express()
app.use(express.static(dist))
app.get('/{*path}', (_req, res) => res.sendFile('index.html', { root: dist }))

app.listen(port, '0.0.0.0', (err) => {
  if (err) throw err
  console.log(`Listening on http://0.0.0.0:${port}`)
})
