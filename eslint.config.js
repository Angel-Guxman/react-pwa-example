import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import airbnb from 'eslint-config-airbnb-base';
import airbnbTypescript from 'eslint-config-airbnb-typescript';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';
export default defineConfig([
	globalIgnores(['dist']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			reactHooks.configs['recommended-latest'],
			reactRefresh.configs.vite,
		],
		plugins: {
			airbnb,
			airbnbTypescript,
		},
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
	},
]);
