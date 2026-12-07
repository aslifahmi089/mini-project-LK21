import { existsSync } from 'node:fs'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'

const localEnvPath = fileURLToPath(new URL('../.env.local', import.meta.url))
if (existsSync(localEnvPath)) process.loadEnvFile(localEnvPath)

const envPath = fileURLToPath(new URL('../.env', import.meta.url))
if (existsSync(envPath)) process.loadEnvFile(envPath)

const apiKey = process.env.OMDB_API_KEY
if (!apiKey) {
  throw new Error('OMDB_API_KEY belum diatur. Isi variabel ini di .env atau environment server.')
}

const port = Number(process.env.PORT || 3001)

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(data))
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || '/', 'http://localhost')

  if (request.method !== 'GET') {
    sendJson(response, 405, { error: 'Method not allowed' })
    return
  }

  if (url.pathname !== '/api/movies/search') {
    sendJson(response, 404, { error: 'Not found' })
    return
  }

  const search = url.searchParams.get('s')?.trim() || ''
  if (search.length < 3 || search.length > 100) {
    sendJson(response, 400, { error: 'Panjang pencarian harus 3 sampai 100 karakter' })
    return
  }

  const omdbUrl = new URL('https://www.omdbapi.com/')
  omdbUrl.searchParams.set('s', search)
  omdbUrl.searchParams.set('apikey', apiKey)

  try {
    const omdbResponse = await fetch(omdbUrl)
    const data = await omdbResponse.json()

    if (!omdbResponse.ok || (data.Response === 'False' && data.Error !== 'Movie not found!')) {
      sendJson(response, 502, { error: 'Gagal menghubungi layanan pencarian film' })
      return
    }

    sendJson(response, 200, data)
  } catch {
    sendJson(response, 502, { error: 'Gagal menghubungi layanan pencarian film' })
  }
})

server.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log(`Movie API listening on port ${port}`)
})
