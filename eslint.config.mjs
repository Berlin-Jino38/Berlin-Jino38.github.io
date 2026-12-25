import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import react from '@eslint-react/eslint-plugin';
import next from '@next/eslint-plugin-next';
import hooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  {
    files: ['**/*.{js,jsx,mjs}'],
    extends: [js.configs.recommended, react.configs.recommended],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { '@next/next': next, 'react-hooks': hooks },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs['core-web-vitals'].rules,
      ...hooks.configs.recommended.rules,
    },
  },
  prettier,
  globalIgnores([
    '.next/**',
    'out/**',
    'dist/**',
    '.cache/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'blob-report/**',
    'lighthouse-results/**',
  ]),
]);
