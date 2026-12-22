import { defineConfig } from "@isentinel/weld";

export default defineConfig({
	deps: {
		alwaysBundle: ["@rbxts/luau-polyfill", "@rbxts/regexp", "@rbxts-js/jest-diff"],
	},
	entry: "luau/init.luau",
	luauRoot: ".",
	output: "bundle/jest-extended.luau",
	project: "bundle.project.json",
});
