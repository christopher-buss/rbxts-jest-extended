import type { jest } from "@rbxts/jest-globals";
import { Number } from "@rbxts/luau-polyfill";

export function toBeOdd(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = Number.isFinite(actual) && math.abs(actual % 2) === 1;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeOdd", "received", "")}\n\n` +
						"Expected value to not be odd received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeOdd", "received", "")}\n\n` +
						"Expected value to be odd received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
