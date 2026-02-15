import type { jest } from "@rbxts/jest-globals";

export function toSatisfyAll<E = unknown>(
	this: jest.MatcherContext,
	actual: Array<E>,
	expected: (x: E) => boolean,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = (actual as Array<defined>).every(expected as (x: defined) => boolean);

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
