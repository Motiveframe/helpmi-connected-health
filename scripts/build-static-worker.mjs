import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { extname, join, relative, resolve } from 'node:path'

const distDirectory = resolve('dist')
const outputDirectory = join(distDirectory, 'server')
const textExtensions = new Set(['.html', '.js', '.css', '.svg', '.json', '.txt', '.xml'])
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const absolutePath = join(directory, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== 'server') files.push(...await collectFiles(absolutePath))
    } else if (entry.name !== 'og.png') {
      files.push(absolutePath)
    }
  }
  return files
}

const assets = {}
for (const file of await collectFiles(distDirectory)) {
  const extension = extname(file).toLowerCase()
  const route = `/${relative(distDirectory, file).replaceAll('\\', '/')}`
  const contents = await readFile(file)
  assets[route] = {
    type: contentTypes[extension] ?? 'application/octet-stream',
    encoding: textExtensions.has(extension) ? 'text' : 'base64',
    body: textExtensions.has(extension) ? contents.toString('utf8') : contents.toString('base64'),
  }
}

await mkdir(outputDirectory, { recursive: true })
await writeFile(join(outputDirectory, 'index.js'), `const assets = ${JSON.stringify(assets)}

function decodeBase64(value) {
  const binary = atob(value)
  return Uint8Array.from(binary, character => character.charCodeAt(0))
}

export default {
  async fetch(request) {
    const url = new URL(request.url)
    const requestedPath = url.pathname === '/' ? '/index.html' : url.pathname
    const asset = assets[requestedPath] ?? assets['/index.html']
    const body = asset.encoding === 'base64' ? decodeBase64(asset.body) : asset.body
    return new Response(body, {
      headers: {
        'content-type': asset.type,
        'cache-control': requestedPath === '/index.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
      },
    })
  },
}
`)
