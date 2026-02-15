import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

export function toBeArray(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = Array.isArray(actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeArray", "received", "")}\n\n` +
						"Expected value to not be an array received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeArray", "received", "")}\n\n` +
						"Expected value to be an array received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
