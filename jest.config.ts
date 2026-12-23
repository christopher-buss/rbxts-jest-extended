import { defineConfig } from "@isentinel/jest-roblox";

export default defineConfig({
	// CI passes `--backend r-engine`.
	backend: "studio-cli",
	outputFile: "jest-output.log",
	placeFile: "test.rbxl",
	rojoProject: "test.project.json",
	test: {
		projects: [
			{
				test: {
					displayName: "rbxts-jest-extended",
					include: ["src/**/*.spec.ts"],
					mockDataModel: true,
					outDir: "out",
				},
			},
		],
		setupFiles: ["./test/setup"],
		typecheck: {
			enabled: true,
			tsconfig: "tsconfig.typetest.json",
		},
	},
});
