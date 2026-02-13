import type { jest } from "@rbxts/jest-globals";

import { contains } from "../utils";

export function toContainValues(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<unknown>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainValues")}\n\n` +
						"Expected object to not contain all values:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainValues")}\n\n` +
						"Expected object to contain all values:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}

function getPass(
	context: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<unknown>,
): boolean {
	if (!typeIs(actual, "table")) {
		return false;
	}

	const values: Array<defined> = [];
	for (const [, value] of actual as Map<string, unknown>) {
		values.push(value as defined);
	}

	return (expected as Array<defined>).every((expectedValue) => {
		return contains(
			(a: unknown, b: unknown) => {
				// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
				return context.equals(a, b, context["customTesters"]);
			},
			values,
			expectedValue,
		);
	});
}
