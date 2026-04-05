import js from "@eslint/js";
import prettierPlugin from "eslint-plugin-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
	// 1. Игнорируемые файлы и папки
	{
		ignores: ["dist", "node_modules", "build", "coverage", "*.config.js"],
	},

	// 2. Базовые рекомендованные конфиги
	js.configs.recommended,
	...tseslint.configs.recommended,

	// 3. Конфигурация для React Hooks
	{
		plugins: {
			"react-hooks": reactHooks,
		},
		rules: reactHooks.configs.recommended.rules,
	},

	// 4. Основной конфиг для ваших файлов
	{
		files: ["**/*.{ts,tsx,js,jsx}"],
		plugins: {
			prettier: prettierPlugin, // 👈 Плагин подключен здесь
			"react-refresh": reactRefresh,
		},
		languageOptions: {
			ecmaVersion: 2020,
			globals: {
				...globals.browser,
				...globals.es2020,
			},
			sourceType: "module",
		},
		rules: {
			// Prettier правило теперь будет работать
			"prettier/prettier": "error",

			// TypeScript правила
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
					caughtErrorsIgnorePattern: "^_",
				},
			],
			"@typescript-eslint/no-explicit-any": "warn",

			// React Refresh (только для экспортируемых компонентов)
			"react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
		},
	}
);
