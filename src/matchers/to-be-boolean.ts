import type { jest } from "@rbxts/jest-globals";

export function toBeBoolean(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeOf(actual) === "boolean";

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeBoolean", "received", "")}\n\n` +
						"Expected value to not be of type boolean, received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeBoolean", "received", "")}\n\n` +
						"Expected value to be of type boolean, received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
