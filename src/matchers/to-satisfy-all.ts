import type { jest } from "@rbxts/jest-globals";

export function toSatisfyAll(
	this: jest.MatcherContext,
	actual: unknown,
	expected: (x: unknown) => boolean,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = (actual as Array<defined>).every(expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toSatisfyAll")}\n\n` +
						"Expected array to not satisfy predicate for all values:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toSatisfyAll")}\n\n` +
						"Expected array to satisfy predicate for all values:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
