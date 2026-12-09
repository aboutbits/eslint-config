import eslint from '@eslint/js'
import json from '@eslint/json'
import { defineConfig } from 'eslint/config'
import importPlugin from 'eslint-plugin-import'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'
import unusedImports from 'eslint-plugin-unused-imports'
import globals from 'globals'
import { configs as tseslintConfigs } from 'typescript-eslint'
import type { ESLint } from 'eslint'

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        // A fixed root keeps typescript-eslint from guessing it from the working
        // directory or the call stack, which fails when ESLint runs below the
        // tsconfig.json or loads several configs in one process. It points at this
        // preset's own folder, which holds no linted files, so it never limits the
        // tsconfig lookup.
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    extends: [
      eslint.configs.recommended,
      tseslintConfigs.strictTypeChecked,
      tseslintConfigs.stylisticTypeChecked,
      importPlugin.flatConfigs.recommended,
      importPlugin.flatConfigs.typescript,
      eslintPluginPrettierRecommended,
    ],
    plugins: {
      'unused-imports': unusedImports,
    },
    settings: {
      'import/resolver': {
        typescript: true,
        node: true,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      // Pairs with `verbatimModuleSyntax` (on in @aboutbits/ts-config 2): it also
      // catches classes imported only as types, which tsc does not flag.
      '@typescript-eslint/consistent-type-imports': 'error',
      // `import { type Foo }` passes the rule above, but `verbatimModuleSyntax`
      // emits it as the side-effect import `import {} from '…'`.
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowNumber: true,
          allowAny: false,
          allowNullish: false,
          allowBoolean: false,
          allowRegExp: false,
          allowNever: false,
        },
      ],
      '@typescript-eslint/prefer-nullish-coalescing': [
        'error',
        {
          ignorePrimitives: { boolean: true },
        },
      ],
      '@typescript-eslint/member-delimiter-style': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-deprecated': 'warn',
      // ----
      // TypeScript reports all of these rules as part of normal type checking,
      // and the plugin re-parses the whole import graph to do it.
      // https://typescript-eslint.io/troubleshooting/typed-linting/performance#eslint-plugin-import
      // Note: import/no-unresolved stays on, since tsc accepts any path matched by a
      // wildcard (e.g. Next's '*.module.css') without checking that the file exists.
      'import/named': 'off',
      'import/namespace': 'off',
      'import/default': 'off',
      'import/no-named-as-default-member': 'off',
      // ----
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'unknown',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
          alphabetize: {
            order: 'asc',
            orderImportKind: 'asc',
            caseInsensitive: false,
          },
          'newlines-between': 'never',
          warnOnUnassignedImports: true,
          named: true,
        },
      ],
      'no-console': [
        'error',
        {
          allow: ['warn', 'error', 'assert'],
        },
      ],
      'no-implicit-coercion': 'error',
      curly: ['error', 'all'],
      'object-shorthand': ['error'],
      eqeqeq: 'error',

      // Rules for eslint-plugin-unused-imports
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
        },
      ],
    },
  },
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    extends: [tseslintConfigs.disableTypeChecked],
  },
  {
    // Vitest's partial mocks use `importOriginal<typeof import('…')>()`. The
    // extensions stay within the first block, which registers the plugin.
    files: ['**/*.{test,spec}.{js,mjs,cjs,ts,jsx,tsx}'],
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { disallowTypeAnnotations: false },
      ],
    },
  },
  {
    files: ['**/*.json'],
    ignores: ['package-lock.json'],
    plugins: { json: json as unknown as ESLint.Plugin },
    language: 'json/json',
    extends: [eslintPluginPrettierRecommended, json.configs.recommended],
  },
  {
    // tsconfig/jsconfig files conventionally allow comments (JSONC), which the
    // strict `json/json` language above rejects.
    files: ['**/tsconfig*.json', '**/jsconfig*.json'],
    language: 'json/jsonc',
  },
])
