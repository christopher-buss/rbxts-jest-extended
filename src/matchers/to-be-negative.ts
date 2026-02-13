import type { jest } from "@rbxts/jest-globals";
import { Number } from "@rbxts/luau-polyfill";

export function toBeNegative(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeIs(actual, "number") && !Number.isNaN(actual) && actual < 0;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeNegative", "received", "")}\n\n` +
						"Expected value to not be a negative number received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeNegative", "received", "")}\n\n` +
						"Expected value to be a negative number received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
