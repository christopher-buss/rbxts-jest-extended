import { isentinel } from "@isentinel/eslint-config";

const SOURCE_FILES = ["src/**/*.ts", "src/**/*.tsx"];

export default isentinel(
	{
		name: "project/root",
		ignores: ["scripts/ralph/**"],
		namedConfigs: true,
		pnpm: true,
		roblox: {
			files: SOURCE_FILES,
			filesTypeAware: SOURCE_FILES,
		},
		test: true,
		type: "package",
		typescript: {
			outOfProjectFiles: ["*.js", "*.ts", ".*.js", ".*.ts", "scripts/*.ts"],
			tsconfigPath: "tsconfig.node.json",
		},
	},
	{
		name: "project/package-json",
		files: ["package.json"],
		rules: {
			// pnpm/action-setup v4 only reads `packageManager`.
			"package-json/consistent-package-manager-declaration": "off",
		},
	},
	{
		name: "project/matchers",
		files: SOURCE_FILES,
		rules: {
			// Matchers receive `unknown` and narrow it with runtime checks that
			// TypeScript cannot follow.
			"ts/no-unsafe-type-assertion": "off",
		},
	},
);
