import { defineConfig } from 'tsdown'

export default defineConfig({
  deps: { neverBundle: ['geojson'] },
  dts: true,
  entry: ['src/**/*.{ts,tsx}'],
  fixedExtension: false,
  format: 'esm',
  outDir: 'lib',
  platform: 'neutral',
  target: 'es2022',
  unbundle: true,
})
