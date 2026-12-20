import { defineConfig } from 'vite-plus'

export default defineConfig({
  lint: {
    ignorePatterns: ['dist/**', 'node_modules/**', 'public/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    ignorePatterns: ['dist/**', 'pnpm-lock.yaml', 'README.md', 'public/**'],
    singleQuote: true,
    semi: false,
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
})
