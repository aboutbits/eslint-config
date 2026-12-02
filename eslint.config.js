import { defineConfig } from 'eslint/config'
// Node strips the types of the TypeScript source, so linting needs no build
import ts from './src/configs/ts.ts'

export default defineConfig([
  ts,
  {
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
