import type { jest } from "@rbxts/jest-globals";
import { Number } from "@rbxts/luau-polyfill";

export function toBeInteger(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeIs(actual, "number") && !Number.isNaN(actual) && actual % 1 === 0;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeInteger", "received", "")}\n\n` +
						"Expected value to not be an integer received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeInteger", "received", "")}\n\n` +
						"Expected value to be an integer received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
