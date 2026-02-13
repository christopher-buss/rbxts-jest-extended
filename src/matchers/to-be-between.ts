import type { jest } from "@rbxts/jest-globals";

export function toBeBetween(
	this: jest.MatcherContext,
	actual: unknown,
	startDate: DateTime,
	endDate: DateTime,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		typeIs(actual, "DateTime") &&
		actual.UnixTimestampMillis >= startDate.UnixTimestampMillis &&
		actual.UnixTimestampMillis <= endDate.UnixTimestampMillis;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeBetween", "received", "")}\n\n` +
						`Expected date to not be between ${printReceived(startDate)} and ${printReceived(endDate)} but received:\n` +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeBetween", "received", "")}\n\n` +
						`Expected date to be between ${printReceived(startDate)} and ${printReceived(endDate)} but received:\n` +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
