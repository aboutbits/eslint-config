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
  exports: true,
})
