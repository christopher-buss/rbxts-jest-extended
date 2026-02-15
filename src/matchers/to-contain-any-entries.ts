import type { jest } from "@rbxts/jest-globals";
import { Array, Object } from "@rbxts/luau-polyfill";

import { contains } from "../utils";

export function toContainAnyEntries(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<readonly [string, unknown]>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainAnyEntries")}\n\n` +
						"Expected object to not contain any of the provided entries:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainAnyEntries")}\n\n` +
						"Expected object to contain any of the provided entries:\n" +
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
	if (!typeIs(actual, "table") || Array.isArray(actual)) {
		return false;
	}

	const entries = Object.entries(actual) as Array<readonly [string, unknown]>;

	return expected.some((entry) => {
		return contains((a, b) => context.equals(a, b, context.customTesters), entries, entry);
	});
}
