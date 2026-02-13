import type { jest } from "@rbxts/jest-globals";

export function toBeAfterOrEqualTo(
	this: jest.MatcherContext,
	actual: unknown,
	expected: DateTime,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		typeOf(actual) === "DateTime" &&
		(actual as DateTime).UnixTimestampMillis >= expected.UnixTimestampMillis;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeAfterOrEqualTo", "received", "")}\n\n` +
						`Expected date to not be after or equal to ${printReceived(expected)} but received:\n` +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeAfterOrEqualTo", "received", "")}\n\n` +
						`Expected date to be after or equal to ${printReceived(expected)} but received:\n` +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
