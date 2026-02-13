import type { jest } from "@rbxts/jest-globals";

export function toBeValidDate(
	this: jest.MatcherContext,
	actual: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeOf(actual) === "DateTime";

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeValidDate", "received", "")}\n\n` +
						"Expected value to not be a valid date received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeValidDate", "received", "")}\n\n` +
						"Expected value to be a valid date received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
