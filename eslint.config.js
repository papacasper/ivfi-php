import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default tseslint.config(
	eslint.configs.recommended,
	tseslint.configs.recommended,
	{
		ignores: [
			'src/core/vendors/**',
			'src/php/**',
			'build/**',
			'node_modules/**'
		]
	},
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.es2021,
				...globals.node
			}
		},
		rules: {
			'no-var': 'warn',
			'no-dupe-class-members': 'error',
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-namespace': 'off',
			'@typescript-eslint/no-this-alias': 'off',
			'@typescript-eslint/no-empty-function': 'off',
			'@typescript-eslint/no-require-imports': 'off',
			'@typescript-eslint/no-unused-vars': ['error', { caughtErrorsIgnorePattern: '^_' }],
			'indent': ['error', 'tab', { SwitchCase: 1 }],
			'quotes': ['error', 'single'],
			'semi': ['error', 'always']
		}
	}
);
