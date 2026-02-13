import type { jest } from "@rbxts/jest-globals";

export function toBeFunction(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeOf(actual) === "function";

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeFunction", "received", "")}\n\n` +
						"Expected value to not be a function, received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeFunction", "received", "")}\n\n` +
						"Expected to receive a function, received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
