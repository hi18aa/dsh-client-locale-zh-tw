import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const lib = join(dirname(fileURLToPath(import.meta.url)), '..', 'lib')
const filename = ['client.js', 'client.cjs']
  .map(name => join(lib, name))
  .find((path) => {
    try {
      readFileSync(path)
      return true
    } catch {
      return false
    }
  })

if (filename === undefined) throw new Error('tsdown 未產生 lib/client.js 或 lib/client.cjs')
const source = readFileSync(filename, 'utf8')
const output = join(lib, 'client.js')

writeFileSync(output, `window.__ModuleLoader__.load({
  id: "dsh-client-locale-zh-tw",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
${source}
    return module.exports;
  }
});
`)
