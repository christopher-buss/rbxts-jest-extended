import type { jest } from "@rbxts/jest-globals";

export function toBeObject(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeIs(actual, "table");

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeObject", "received", "")}\n\n` +
						"Expected value to not be an object, received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeObject", "received", "")}\n\n` +
						"Expected value to be an object, received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
