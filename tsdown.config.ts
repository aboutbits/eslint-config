import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    'configs/formatjs': 'src/configs/formatjs.ts',
    'configs/jest': 'src/configs/jest.ts',
    'configs/next': 'src/configs/next.ts',
    'configs/react': 'src/configs/react.ts',
    'configs/storybook': 'src/configs/storybook.ts',
    'configs/tailwind': 'src/configs/tailwind.ts',
    'configs/ts': 'src/configs/ts.ts',
  },
  format: 'esm',
  platform: 'node',
  fixedExtension: false,
  dts: true,
  // the consumer installs these plugins for the next and storybook presets, so
  // import them instead of bundling them as devDependencies
  deps: {
    neverBundle: ['@next/eslint-plugin-next', 'eslint-plugin-storybook'],
  },
  exports: true,
})
