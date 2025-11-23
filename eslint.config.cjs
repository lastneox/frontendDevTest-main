// eslint.config.cjs
const globals = require('globals');
const tseslint = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const reactPlugin = require('eslint-plugin-react');
const reactHooks = require('eslint-plugin-react-hooks');
const a11y = require('eslint-plugin-jsx-a11y');

module.exports = [
    {
        files: ['**/*.{ts,tsx,js}'],
        ignores: ['dist/**', 'node_modules/**'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: globals.browser,
            parser: tsParser,
            parserOptions: {
                ecmaFeatures: { jsx: true },
            },
        },
        plugins: {
            '@typescript-eslint': tseslint,
            react: reactPlugin,
            'react-hooks': reactHooks,
            'jsx-a11y': a11y,
        },
        settings: {
            react: { version: 'detect' },
        },
        rules: {
            // Base
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

            // React
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',

            // Hooks
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',

            // A11y
            'jsx-a11y/alt-text': 'warn',
        },
    },
    {
        files: ['src/test/**/*.{ts,tsx}'],
        languageOptions: {
            globals: { ...globals.browser, ...globals.node, ...globals.jest },
        },
        rules: {},
    },
];
