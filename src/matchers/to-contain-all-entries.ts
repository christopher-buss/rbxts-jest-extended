import type { jest } from "@rbxts/jest-globals";
import { Array, Object } from "@rbxts/luau-polyfill";

import { containsEntry } from "../utils";

export function toContainAllEntries<E = unknown>(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<readonly [keyof E, E[keyof E]]>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainAllEntries")}\n\n` +
						"Expected object to not only contain all of the given entries:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainAllEntries")}\n\n` +
						"Expected object to only contain all of the given entries:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}

function getPass<E = unknown>(
	context: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<readonly [keyof E, E[keyof E]]>,
): boolean {
	if (!typeIs(actual, "table") || Array.isArray(actual)) {
		return false;
	}

	const keyCount = Object.keys(actual).size();

	return (
		expected.size() === keyCount &&
		expected.every((entry) => {
			return containsEntry(
				(a, b) => {
					return context.equals(a, b, context.customTesters);
				},
				actual as Record<string, unknown>,
				entry as unknown as [string, unknown],
			);
		})
	);
}
