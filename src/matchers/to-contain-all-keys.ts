import type { jest } from "@rbxts/jest-globals";
import { Array, Object } from "@rbxts/luau-polyfill";

import { contains } from "../utils";

export function toContainAllKeys(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<string>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);
	const received =
		typeIs(actual, "table") && !Array.isArray(actual)
			? Object.keys(actual as Record<string, unknown>)
			: actual;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainAllKeys")}\n\n` +
						"Expected object to not contain all keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(received)}`
				: `${matcherHint(".toContainAllKeys")}\n\n` +
						"Expected object to contain all keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(received)}`;
		},
		pass,
	};
}

function getPass(
	context: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<string>,
): boolean {
	if (!typeIs(actual, "table") || Array.isArray(actual)) {
		return false;
	}

	const objectKeys = Object.keys(actual) as Array<defined>;

	return (
		objectKeys.size() === expected.size() &&
		expected.every((key) => {
			return contains((a, b) => context.equals(a, b, context.customTesters), objectKeys, key);
		})
	);
}
