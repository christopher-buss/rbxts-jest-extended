import type { jest } from "@rbxts/jest-globals";

import { contains } from "../utils";

export function toBeOneOf(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<defined>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = contains(
		(a: unknown, b: unknown) => {
			// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
			return this.equals(a, b, this["customTesters"]);
		},
		expected,
		actual,
	);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeOneOf")}\n\n` +
						"Expected value to not be in list:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeOneOf")}\n\n` +
						"Expected value to be in list:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
