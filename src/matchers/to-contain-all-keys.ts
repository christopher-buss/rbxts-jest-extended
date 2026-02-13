import type { jest } from "@rbxts/jest-globals";

import { contains } from "../utils";

export function toContainAllKeys(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<string>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainAllKeys")}\n\n` +
						"Expected object to not contain all keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(getKeys(actual))}`
				: `${matcherHint(".toContainAllKeys")}\n\n` +
						"Expected object to contain all keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(getKeys(actual))}`;
		},
		pass,
	};
}

function getKeys(actual: unknown): Array<string> {
	if (!typeIs(actual, "table")) {
		return [];
	}

	const keys: Array<string> = [];
	for (const [key] of actual as Map<string, unknown>) {
		keys.push(key);
	}

	return keys;
}

function getPass(
	context: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<string>,
): boolean {
	if (!typeIs(actual, "table")) {
		return false;
	}

	const objectKeys = getKeys(actual) as Array<defined>;
	return (
		objectKeys.size() === expected.size() &&
		expected.every((key) => {
			return contains(
				(a: unknown, b: unknown) => {
					// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
					return context.equals(a, b, context["customTesters"]);
				},
				objectKeys,
				key,
			);
		})
	);
}
