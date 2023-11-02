import { defineFlatConfig } from 'eslint-define-config';
import * as emotionPlugin from '@emotion/eslint-plugin';
// import {
//     stylistic,
// } from '@antfu/eslint-config';

import { FlatCompat } from '@eslint/eslintrc';
import path from 'path';
import { fileURLToPath } from 'url';

// mimic CommonJS variables -- not needed if using CommonJS
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
});

export default defineFlatConfig([
    ...compat.extends('@applint/eslint-config', '@applint/eslint-config/typescript/react'),
    {
        rules: {
            '@typescript-eslint/no-duplicate-imports': 'off',
            'import/no-duplicates': 'warn',
            'react/jsx-indent': 'off',
            'react/jsx-indent-props': 'off',
        },
    },
    {
        files: ['src/**/*.{ts,tsx}'],
        rules: {
            '@typescript-eslint/no-unused-vars': 'warn',
        },
    },
    {
        files: ['src/**/*.{js,ts,jsx,tsx}'],
        plugins: {
            emotionPlugin,
        },
        rules: {
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/unbound-method': 'off',
            'react/jsx-uses-react': 'off',
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
            'react-hooks/exhaustive-deps': 'off',
            'jsx-a11y/accessible-emoji': 'off',
            'jsx-a11y/click-events-have-key-events': 'off',
            'jsx-a11y/no-static-element-interactions': 'off',
            'no-console': ['warn', { allow: ['warn', 'error'] }],
            'emotionPlugin/pkg-renaming': 'error',
            'react/no-unknown-property': ['error', { ignore: ['css'] }],
            'react/jsx-wrap-multilines': ['error',
                {
                    return: 'parens-new-line',
                },
                // {
                // declaration: 'parens-new-line',
                // assignment: 'parens-new-line',
                // arrow: 'parens-new-line',
                // condition: 'parens-new-line',
                // logical: 'parens-new-line',
                // prop: 'parens-new-line',
                // }
            ],

            // Default Base Stylistic Config (most of rules are inherited from prettier config)
            indent: [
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
            // 'semi': [ 'error', 'always' ],
            // quotes:['error','single'],
            'quote-props': ['error', 'consistent-as-needed'],
            'jsx-quotes': ['error', 'prefer-single'],
            'comma-dangle': ['error', 'only-multiline'],
            'object-curly-spacing': ['error', 'always'],
            'array-bracket-spacing': ['error', 'always', { singleValue: false, objectsInArrays: false, arraysInArrays: false }],
            'arrow-parens': ['error', 'as-needed', { requireForBlockBody: true }],
            'no-multiple-empty-lines': ['error', { max: 6 }],

            // Some style custom (can be override with adding new config objs below)
            'space-before-function-paren': 'off',
            'multiline-ternary': 'off',
            'dot-notation': 'off',
            '@typescript-eslint/naming-convention': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
        },
    },
    // 添加一组obj，使用stylistic在自己需要的代码文件夹内单独匹配你想要的特有的格式
    // {},
]);