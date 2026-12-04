import next from '@next/eslint-plugin-next'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    files: ['**/*.{js,cjs,mjs,jsx,ts,tsx}'],
    // core-web-vitals includes the Next recommended rules
    extends: [next.configs['core-web-vitals']],
    rules: {
      '@next/next/no-img-element': 'off',
    },
  },
])
