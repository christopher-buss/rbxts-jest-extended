import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

export function toSatisfyAny(
	this: jest.MatcherContext,
	actual: unknown,
	expected: (x: unknown) => boolean,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	let pass = false;

	if (Array.isArray(actual)) {
		pass = (actual as Array<defined>).some(expected as (x: defined) => boolean);
	}

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toSatisfyAny")}\n\n` +
						"Expected array to not satisfy predicate for any value:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toSatisfyAny")}\n\n` +
						"Expected array to satisfy predicate for any values:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
