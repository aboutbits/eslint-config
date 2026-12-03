import { defineConfig } from 'eslint/config'
// Node strips the types of the TypeScript source, so linting needs no build
import ts from './src/configs/ts.ts'

export default defineConfig([
  ts,
  {
    // The preset's root is src/configs here, which the project service cannot
    // resolve this repo's tsconfig.json from, so point it at the repo root
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    ignores: ['node_modules', 'dist'],
  },
])
