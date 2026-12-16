import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync(path.resolve(__dirname, 'package.json'), 'utf8'))
const sha = process.env.GIT_SHA || execFileSync('git', ['rev-parse', '--short=7', 'HEAD'], { cwd: __dirname, encoding: 'utf8' }).trim()

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.APP_BUILD': JSON.stringify({ version, sha }) },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  envPrefix: ['VITE_'],
})
