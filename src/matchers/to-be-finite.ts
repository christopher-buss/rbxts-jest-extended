import type { jest } from "@rbxts/jest-globals";
import { Number } from "@rbxts/luau-polyfill";

export function toBeFinite(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		typeIs(actual, "number") &&
		!Number.isNaN(actual) &&
		actual !== math.huge &&
		actual !== -math.huge;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeFinite", "received", "")}\n\n` +
						"Expected value to not be finite received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeFinite", "received", "")}\n\n` +
						"Expected value to be finite received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
