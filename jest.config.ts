import type { Config } from "@isentinel/jest-roblox";

export default {
	backend: "open-cloud",
	compact: false,
	outputFile: "jest-output.log",
	placeFile: "test.rbxl",
	projects: ["ReplicatedStorage"],
	rojoProject: "test.project.json",
	setupFiles: ["TestService/setup"],
} satisfies Config;
