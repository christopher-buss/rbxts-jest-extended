import type { jest } from "@rbxts/jest-globals";

import { containsEntry } from "../utils";

export function toContainAllEntries(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<readonly [string, unknown]>,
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

function getPass(
	context: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<readonly [string, unknown]>,
): boolean {
	if (!typeIs(actual, "table")) {
		return false;
	}

	let keyCount = 0;
	for (const [_key] of actual as Map<string, unknown>) {
		keyCount += 1;
	}

	return (
		expected.size() === keyCount &&
		expected.every((entry) => {
			return containsEntry(
				(a: unknown, b: unknown) => {
					// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
					return context.equals(a, b, context["customTesters"]);
				},
				actual as Record<string, unknown>,
				entry as [string, unknown],
			);
		})
	);
}
