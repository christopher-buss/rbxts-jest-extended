import type { jest } from "@rbxts/jest-globals";
import { Number } from "@rbxts/luau-polyfill";

export function toBePositive(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeIs(actual, "number") && actual > 0 && !Number.isNaN(actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBePositive", "received", "")}\n\n` +
						"Expected value to not be positive received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBePositive", "received", "")}\n\n` +
						"Expected value to be positive received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
