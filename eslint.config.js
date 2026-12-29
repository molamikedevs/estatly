
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import { readdirSync } from 'node:fs'
import tseslint from 'typescript-eslint'

// One rule per folder, so a new feature is covered automatically
const features = readdirSync('src/features')

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  // Shared code never imports from a feature
  {
    files: ['src/{api,components,hooks,lib}/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: 'features/',
              message: 'Shared code cannot import from a feature.',
            },
          ],
        },
      ],
    },
  },
  // A feature never imports from another feature
  ...features.map((feature) => ({
    files: [`src/features/${feature}/**/*.{ts,tsx}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              // Both ways of writing it: "@/features/clients/..." and "../clients/..."
              regex: `features/(?!${feature}/)|^(\\.\\./)+(${features.filter((name) => name !== feature).join('|')})/`,
              message:
                'Features cannot import from each other. Move shared code to hooks, lib or components.',
            },
          ],
        },
      ],
    },
  })),
  {
    files: ['src/components/ui/**/*.{ts,tsx}', 'src/hooks/**/*.{ts,tsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
      'react-hooks/set-state-in-effect': 'off',
    },
  },
])

