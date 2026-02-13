import type { jest } from "@rbxts/jest-globals";

export function toBeDate(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeOf(actual) === "DateTime";

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeDate", "received", "")}\n\n` +
						"Expected value to not be a date received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeDate", "received", "")}\n\n` +
						"Expected value to be a date received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
