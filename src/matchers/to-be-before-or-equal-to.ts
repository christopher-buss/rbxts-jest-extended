import type { jest } from "@rbxts/jest-globals";

export function toBeBeforeOrEqualTo(
	this: jest.MatcherContext,
	actual: unknown,
	expected: DateTime,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		typeOf(actual) === "DateTime" &&
		(actual as DateTime).UnixTimestampMillis <= expected.UnixTimestampMillis;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeBeforeOrEqualTo", "received", "")}\n\n` +
						`Expected date to not be before or equal to ${printReceived(expected)} but received:\n` +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeBeforeOrEqualTo", "received", "")}\n\n` +
						`Expected date to be before or equal to ${printReceived(expected)} but received:\n` +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
