import type { jest } from "@rbxts/jest-globals";

import { containsEntry } from "../utils";

export function toContainEntries(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<readonly [string, unknown]>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainEntries")}\n\n` +
						"Expected object to not contain all of the given entries:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainEntries")}\n\n` +
						"Expected object to contain all of the given entries:\n" +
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
	expected: ReadonlyArray<readonly [string, unknown]>,
): boolean {
	if (!typeIs(actual, "table")) {
		return false;
	}

	return expected.every((entry) => {
		return containsEntry(
			(a: unknown, b: unknown) => {
				// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
				return context.equals(a, b, context["customTesters"]);
			},
			actual as Record<string, unknown>,
			entry as [string, unknown],
		);
	});
}
