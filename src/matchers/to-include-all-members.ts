import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

import { contains } from "../utils";

export function toIncludeAllMembers(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<unknown>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toIncludeAllMembers")}\n\n` +
						"Expected list to not have all of the following members:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toIncludeAllMembers")}\n\n` +
						"Expected list to have all of the following members:\n" +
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

	return (expected as Array<defined>).every((value) => {
		return contains(
			(a: unknown, b: unknown) => {
				// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
				return context.equals(a, b, context["customTesters"]);
			},
			actual as ReadonlyArray<defined>,
			value,
		);
	});
}
