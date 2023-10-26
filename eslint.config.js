// import eslintPlugin from '@typescript-eslint/eslint-plugin'
import eslint from '@eslint/js';
import globals from 'globals';

import tsParser from '@typescript-eslint/parser';
import tsEsLintPlugin from '@typescript-eslint/eslint-plugin';
import * as emotionPlugin from '@emotion/eslint-plugin';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import simpleImportSortPlugin from 'eslint-plugin-simple-import-sort';
import stylisticPlugin from '@stylistic/eslint-plugin';
// import prettierPlugin from 'eslint-plugin-prettier';

import standardConfig from 'eslint-config-standard';

import { FlatCompat } from '@eslint/eslintrc';
import path from 'path';
import { fileURLToPath } from 'url';

// mimic CommonJS variables -- not needed if using CommonJS
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
});

export default [
    eslint.configs.recommended,
    ...compat.config(tsEsLintPlugin.configs.base),
    ...compat.config(tsEsLintPlugin.configs['eslint-recommended']),
    {
        files: [ '*.ts', '*.tsx', '*.mts', '*.cts' ],
        rules: tsEsLintPlugin.configs.recommended.rules,
    },
    ...compat.config(standardConfig),
    ...compat.config(reactPlugin.configs.recommended),
    ...compat.config(reactPlugin.configs['jsx-runtime']),
    ...compat.config(jsxA11yPlugin.configs.recommended),
    ...compat.config(reactHooksPlugin.configs.recommended),

    {
    // Config Name: The lint config for js|jsx|ts|tsx
        files: [ 'src/**/*.js', 'src/**/*.jsx', 'src/**/*.ts', 'src/**/*.tsx' ],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.es2021,
                ...globals.node,
                ...globals.amd,
            },
            parser: tsParser,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
                ecmaVersion: 'latest',
                sourceType: 'module',
            },
        },
        plugins: {
            emotionPlugin,
            reactPlugin,
            simpleImportSortPlugin,
            /**
             * Eslint stylistic
             * @see https://eslint.style/packages/default
             */
            stylisticPlugin,
            // prettierPlugin,
        },
        settings: {
            'react': {
                version: 'detect',
            },
            'import/resolver': {
                node: {
                    paths: ['src'],
                    extensions: [ '.js', '.jsx', '.ts', '.tsx' ],
                },
            },
        },
        rules: {
            '@typescript-eslint/no-explicit-any': 'off',
            'react/jsx-uses-react': 'off',
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
            'react-hooks/exhaustive-deps': 'off',
            'jsx-a11y/accessible-emoji': 'off',
            'jsx-a11y/anchor-is-valid': [
                'warn',
                {
                    components: ['Link'],
                    specialLink: [ 'hrefLeft', 'hrefRight' ],
                    aspects: [ 'invalidHref', 'preferButton' ],
                },
            ],
            'jsx-a11y/click-events-have-key-events': 'off',
            'jsx-a11y/no-static-element-interactions': 'off',
            'simpleImportSortPlugin/imports': 'warn',
            'simpleImportSortPlugin/exports': 'warn',
            // 'prettier/prettier': ['error', {}, { usePrettierrc: true }],
            'react/jsx-filename-extension': [
                1,
                { extensions: [ '.js', '.jsx', '.tsx', '.ts' ] },
            ],
            'no-console': [ 'warn', { allow: [ 'warn', 'error' ] }],
            'emotionPlugin/pkg-renaming': 'error',
            'react/no-unknown-property': [ 'error', { ignore: ['css'] }],
            // 'multiline-ternary': ['error', 'never'],
        },
    },
    {
        // For JSXs and TSXs
        files: ['src/**/*.{jsx,tsx}'],
        rules: {
            'react/jsx-one-expression-per-line': [ 'error', { allow: 'single-child' }],
            'react/jsx-closing-bracket-location': [ 'error', 'tag-aligned' ],
            'react/jsx-wrap-multilines': [ 'error', {
                // declaration: 'parens-new-line',
                // assignment: 'parens-new-line',
                return: 'parens-new-line',
                // arrow: 'parens-new-line',
                // condition: 'parens-new-line',
                // logical: 'parens-new-line',
                // prop: 'parens-new-line',
            },
            ],
        }
    },
    {
        // For d.ts file
        files: ['**/*.d.ts'],
        rules: {
            'no-unused-vars': 'off'
        }
    },
    {
        // Default Base Stylistic Config (most of rules are inherited from prettier config)
        files: [ 'src/**/*.{js,jsx,ts,tsx}', '**/*.config.{js,ts,cjs,mjs}' ],
        rules: {
            'indent': [
                'error',
                4,
                {
                    // ignoredNodes: ['ConditionalExpression'],
                //   SwitchCase: 2,
                //   VariableDeclarator: 'first',
                //   outerIIFEBody: 'off',
                //   MemberExpression: 1,
                //   FunctionDeclaration: { parameters: 'first' },
                //   FunctionExpression: { parameters: 'first' },
                //   CallExpression: { arguments: 'first' },
                //   StaticBlock: { body: 1 },
                //   ArrayExpression: 'first',
                //   ObjectExpression: 'first',
                //   ImportDeclaration: 'first',
                //   flatTernaryExpressions: true,
                //   offsetTernaryExpressions: true,
                //   ignoreComments: true
                },
            ],
            'semi': [ 'error', 'always' ],
            'quotes': [ 'error', 'single' ],
            'quote-props': [ 'error', 'consistent-as-needed' ],
            'jsx-quotes': [ 'error', 'prefer-single' ],
            'comma-dangle': [ 'error', 'only-multiline' ],
            'object-curly-spacing': [ 'error', 'always' ],
            'array-bracket-spacing': [ 'error', 'always', { singleValue: false, objectsInArrays: false, arraysInArrays: false }],
            'arrow-parens': [ 'error', 'as-needed', { requireForBlockBody: true }],
            'no-multiple-empty-lines': [ 'error', { max: 6 }],

            // Some style custom (can be override with adding new config objs below)
            'space-before-function-paren': 'off',
            'multiline-ternary': 'off',
            'no-unused-vars': 'warn',
            'dot-notation': 'off'
        },
    },

    // 添加一组obj，使用stylistic在自己需要的代码文件夹内单独匹配你想要的特有的格式
    // {},

    // 不推荐打开以下的prettier设置，我们可以只用eslint做default formatter，并不推荐安装prettier插件，经测试会和eslint的formatter功能起冲突
    // ...compat.config(prettierPlugin.configs.recommended),
    // {
    //     files: [ 'src/**/*.{js,jsx,ts,tsx}', '**/*.config.{js,ts,cjs,mjs}' ],
    //     plugins: {
    //         prettierPlugin, // 需要在最上面引入，现在是comment状态
    //     },
    //     rules: {
    //         'prettier/prettier': ['error', {}, { usePrettierrc: true }],
    //     }
    // }
];
