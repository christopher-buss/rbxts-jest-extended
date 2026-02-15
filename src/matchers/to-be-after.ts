import type { jest } from "@rbxts/jest-globals";

export function toBeAfter(
	this: jest.MatcherContext,
	actual: unknown,
	after: DateTime,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		typeIs(actual, "DateTime") && actual.UnixTimestampMillis > after.UnixTimestampMillis;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeAfter", "received", "")}\n\n` +
						`Expected date to not be after ${printReceived(after)} but received:\n` +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeAfter", "received", "")}\n\n` +
						`Expected date to be after ${printReceived(after)} but received:\n` +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
