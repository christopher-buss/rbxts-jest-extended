import type { jest } from "@rbxts/jest-globals";

export function toBeString(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeOf(actual) === "string";

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeString", "received", "")}\n\n` +
						"Expected value to not be of type string received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeString", "received", "")}\n\n` +
						"Expected value to be of type string:\n" +
						`  ${printExpected("type of string")}\n` +
						"Received:\n" +
						`  ${printReceived(typeOf(actual))}`;
		},
		pass,
	};
}
