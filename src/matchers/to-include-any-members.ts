import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

import { contains } from "../utils";

export function toIncludeAnyMembers(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<unknown>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toIncludeAnyMembers")}\n\n` +
						"Expected list to not include any of the following members:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toIncludeAnyMembers")}\n\n` +
						"Expected list to include any of the following members:\n" +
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
	if (!Array.isArray(actual) || !Array.isArray(expected)) {
		return false;
	}

	return (expected as Array<defined>).some((member) => {
		return contains(
			(a, b) => {
				return context.equals(a, b, context.customTesters);
			},
			actual as ReadonlyArray<defined>,
			member,
		);
	});
}
