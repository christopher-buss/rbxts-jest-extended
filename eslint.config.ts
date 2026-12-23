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
			parserOptionsTypeAware: {
				projectService: true,
			},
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
