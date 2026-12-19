// Writes models/index.json from models/custom/catalog.json, so the engine's loadModels(['<id>']) finds the owner's own
// .glb files by id. Entries that pf.mjs wrote (Polyfork models) are kept as they are.
// Usage: node build-index.mjs   (run it after adding or renaming a model in the catalog)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const CATALOG = path.join(ROOT, 'models', 'custom', 'catalog.json')
const INDEX = path.join(ROOT, 'models', 'index.json')

const raw = JSON.parse(fs.readFileSync(CATALOG, 'utf8').replace(/^\uFEFF/, ''))
const list = Array.isArray(raw) ? raw : raw.models ?? []
const index = fs.existsSync(INDEX) ? JSON.parse(fs.readFileSync(INDEX, 'utf8').replace(/^\uFEFF/, '')) : {}

let added = 0, missing = []
for (const m of list) {
  if (!m.id || !m.file) continue
  if (!fs.existsSync(path.join(ROOT, m.file))) { missing.push(m.file); continue }
  index[m.id] = {
    ...(index[m.id] ?? {}),
    file: '/' + m.file.replace(/\\/g, '/'),          // the engine serves the repo root, so models/custom/... is at /models/custom/...
    type: m.type ?? null, height: m.height ?? null, scale: m.scale ?? 1, front: m.front ?? '+z',
    source: m.source ?? 'owner catalog',
  }
  added++
}
fs.mkdirSync(path.dirname(INDEX), { recursive: true })
fs.writeFileSync(INDEX, JSON.stringify(index, null, 1))
console.log(`models/index.json: ${added} owner models indexed, ${Object.keys(index).length} entries in total`)
if (missing.length) { console.log('MISSING files (listed in the catalog, not on disk):'); for (const f of missing) console.log('  ' + f); process.exitCode = 1 }
