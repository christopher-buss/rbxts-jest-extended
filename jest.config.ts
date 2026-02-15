import type { Config } from "@isentinel/jest-roblox";

import process from "node:process";

export default {
	backend: "open-cloud",
	ci: process.env["CI"] === "1",
	compact: false,
	outputFile: "jest-output.log",
	placeFile: "test.rbxl",
	projects: ["ReplicatedStorage"],
	rojoProject: "test.project.json",
	setupFiles: ["TestService/setup"],
} satisfies Config;
