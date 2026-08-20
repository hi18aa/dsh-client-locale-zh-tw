import { defineConfig } from 'tsdown'

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    platform: 'node',
    format: 'esm',
    dts: true,
    outDir: 'lib',
    fixedExtension: false,
  },
  {
    entry: { client: 'src/client/index.tsx' },
    platform: 'browser',
    format: 'cjs',
    dts: false,
    outDir: 'lib',
    fixedExtension: false,
    deps: { neverBundle: ['react', 'react/jsx-runtime'] },
  },
])
