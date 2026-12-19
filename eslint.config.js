import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: [
      'node_modules/**',
      'vendor/**',
      'dist/**',
      'test-results/**',
      'playwright-report/**',
      '.opencode/**',
      'docs/**',
      'storage/**',
      'database/**',
      'backend/**',
      'public/**'
    ]
  },
  js.configs.recommended,
  {
    files: ['src/scripts/**/*.js', 'src/i18n/**/*.js', 'vite.config.js', 'eslint.config.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  {
    files: ['**/*.cjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.browser
      }
    }
  }
];
