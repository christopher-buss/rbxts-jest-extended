import type { jest } from "@rbxts/jest-globals";

export function toBeNumber(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeOf(actual) === "number";

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeNumber", "received", "")}\n\n` +
						"Expected value to not be a number received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeNumber", "received", "")}\n\n` +
						"Expected value to be a number received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
