import js from '@eslint/js';
import nxPlugin from '@nx/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettier from 'eslint-config-prettier';

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.next/**',
      '**/storybook-static/**',
      '**/coverage/**',
      '**/.turbo/**'
    ]
  },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        document: 'readonly',
        window: 'readonly',
        HTMLElement: 'readonly'
      }
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      '@nx': nxPlugin
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: 'type:app',
              onlyDependOnLibsWithTags: ['type:lib']
            },
            {
              sourceTag: 'scope:ui-react',
              onlyDependOnLibsWithTags: ['scope:tokens', 'scope:styles']
            },
            {
              sourceTag: 'scope:ui-syncfusion',
              onlyDependOnLibsWithTags: ['scope:ui-react', 'scope:tokens', 'scope:styles']
            },
            {
              sourceTag: 'scope:ui-apu',
              onlyDependOnLibsWithTags: ['scope:ui-react', 'scope:ui-syncfusion', 'scope:tokens', 'scope:styles']
            },
            {
              sourceTag: 'scope:tokens',
              onlyDependOnLibsWithTags: []
            },
            {
              sourceTag: 'scope:styles',
              onlyDependOnLibsWithTags: ['scope:tokens']
            }
          ]
        }
      ],
      'no-undef': 'off',
      'no-console': 'off'
    }
  },
  prettier
];
