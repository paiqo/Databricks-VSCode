module.exports = [{
    files: ['src/**/*.ts'],
    languageOptions: { parser: require('@typescript-eslint/parser') },
    rules: {
        'no-dupe-else-if': 'error',
        'no-dupe-keys': 'error',
        'no-duplicate-case': 'error',
        'no-unsafe-finally': 'error',
        'no-unreachable': 'error',
        'no-async-promise-executor': 'error',
        'valid-typeof': 'error'
    }
}];
