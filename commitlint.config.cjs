module.exports = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-empty': [ 2, 'never' ], // 如果提交时 type 为空了，则 error 提示
        'type-enum': [
            2,
            'always',
            [
                // 如果提交时 type 不是下面这些枚举值，则 error 提示
                'feat', // New feature
                'fix', // bug fix
                'docs', // Renew the Documentation
                'style', // Format or space. These do not affect code compiling and execution
                'refactor',
                'perf', // Performance improvement
                'test', // Add or modify tests
                'build', // About build and some configuration about build
                'revert', // Revert a git commit
                'cicd', // About CICD
                'chore', // Modify other config files or others
                'merge', // Git merge
            ],
        ],
    },
};
