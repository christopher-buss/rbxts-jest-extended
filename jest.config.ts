import { defineConfig } from "@isentinel/jest-roblox";

export default defineConfig({
	backend: "open-cloud",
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
	},
});
