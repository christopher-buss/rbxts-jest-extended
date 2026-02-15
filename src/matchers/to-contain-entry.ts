import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

import { containsEntry } from "../utils";

export function toContainEntry(
	this: jest.MatcherContext,
	actual: unknown,
	expected: readonly [string, unknown],
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainEntry")}\n\n` +
						"Expected object to not contain entry:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainEntry")}\n\n` +
						"Expected object to contain entry:\n" +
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
	expected: readonly [string, unknown],
): boolean {
	if (!typeIs(actual, "table") || Array.isArray(actual)) {
		return false;
	}

	return containsEntry(
		(a, b) => {
			return context.equals(a, b, context.customTesters);
		},
		actual as Record<string, unknown>,
		expected as [string, unknown],
	);
}
