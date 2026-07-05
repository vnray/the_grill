// Server startup script — use: node server/start.mjs
import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const serverPath = join(__dirname, 'index.ts')

const child = spawn('npx', ['tsx', serverPath], {
  stdio: 'inherit',
  cwd: join(__dirname, '..'),
})

process.on('SIGINT', () => child.kill())
process.on('SIGTERM', () => child.kill())
