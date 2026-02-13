import type { jest } from "@rbxts/jest-globals";

export function toBeFalse(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = actual === false;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeFalse", "received", "")}\n\n` +
						"Expected value to not be false received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeFalse", "received", "")}\n\n` +
						"Expected value to be false:\n" +
						`  ${printExpected(false)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
