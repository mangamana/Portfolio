import { mkdir, readFile, writeFile } from 'node:fs/promises'
import type { IncomingMessage } from 'node:http'
import path from 'node:path'
import type { Plugin } from 'vite'

/**
 * Plugin Vite réservé au mode développement (`apply: 'serve'`).
 *
 * Il expose l'API utilisée par l'interface /admin pour lire et écrire
 * `src/data/projects.json` et enregistrer les captures dans `public/projects`.
 * Il n'existe pas dans le build de production : rien n'est modifiable
 * depuis le site déployé.
 */

const DATA_FILE = path.resolve('src/data/projects.json')
const IMAGE_DIR = path.resolve('public/projects')
const MAX_BODY = 12 * 1024 * 1024
const IMAGE_TYPES: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => {
      size += chunk.length
      if (size > MAX_BODY) {
        reject(new Error('Requête trop volumineuse'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')))
    req.on('error', reject)
  })
}

function isLocal(req: IncomingMessage): boolean {
  const address = req.socket.remoteAddress ?? ''
  return address === '127.0.0.1' || address === '::1' || address === '::ffff:127.0.0.1'
}

function isSafeId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9][a-z0-9-]{0,63}$/.test(value)
}

export function adminPlugin(): Plugin {
  return {
    name: 'portfolio-admin',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url ?? '').split('?')[0]

        if (url === '/admin' || url === '/admin/') {
          req.url = '/admin.html'
          return next()
        }
        if (!url.startsWith('/__admin/')) return next()

        const send = (status: number, body: unknown) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(body))
        }

        // Garde-fous : poste local uniquement et même origine (anti-CSRF).
        const origin = req.headers.origin
        const host = req.headers.host
        if (!isLocal(req) || (origin && new URL(origin).host !== host)) {
          return send(403, { error: 'Accès refusé' })
        }

        try {
          if (url === '/__admin/projects' && req.method === 'GET') {
            return send(200, JSON.parse(await readFile(DATA_FILE, 'utf-8')))
          }

          if (url === '/__admin/projects' && req.method === 'PUT') {
            const data: unknown = JSON.parse(await readBody(req))
            if (!Array.isArray(data)) return send(400, { error: 'Un tableau est attendu' })
            const ids = new Set<string>()
            for (const item of data) {
              if (!isSafeId(item?.id) || typeof item?.name !== 'string' || !item.name.trim()) {
                return send(400, { error: 'Chaque projet doit avoir un identifiant et un nom valides' })
              }
              if (ids.has(item.id)) return send(400, { error: `Identifiant en double : ${item.id}` })
              ids.add(item.id)
            }
            await writeFile(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf-8')
            return send(200, { ok: true })
          }

          if (url === '/__admin/upload' && req.method === 'POST') {
            const { id, type, data } = JSON.parse(await readBody(req)) as {
              id?: unknown
              type?: unknown
              data?: unknown
            }
            const ext = typeof type === 'string' ? IMAGE_TYPES[type] : undefined
            if (!isSafeId(id) || !ext || typeof data !== 'string') {
              return send(400, { error: 'Image ou identifiant invalide (PNG, JPG, WebP ou GIF)' })
            }
            await mkdir(IMAGE_DIR, { recursive: true })
            // Suffixe horaire : évite le cache navigateur après remplacement.
            const file = `${id}-${Date.now().toString(36)}.${ext}`
            await writeFile(path.join(IMAGE_DIR, file), Buffer.from(data, 'base64'))
            return send(200, { path: `/projects/${file}` })
          }

          return send(404, { error: 'Route inconnue' })
        } catch (error) {
          return send(500, { error: error instanceof Error ? error.message : 'Erreur serveur' })
        }
      })
    },
  }
}
