import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

import { containsEntry } from "../utils";

export function toPartiallyContain(
	this: jest.MatcherContext,
	actual: unknown,
	expected: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toPartiallyContain")}\n\n` +
						"Expected array not to partially contain:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toPartiallyContain")}\n\n` +
						"Expected array to partially contain:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}

function getPass(context: jest.MatcherContext, actual: unknown, expected: unknown): boolean {
	if (!Array.isArray(actual) || !typeIs(expected, "table")) {
		return false;
	}

	const equals = (a: unknown, b: unknown): boolean => {
		// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
		return context.equals(a, b, context["customTesters"]);
	};

	return (actual as Array<defined>).some((value) => isPartialMatch(equals, value, expected));
}

function isPartialMatch(
	equals: (a: unknown, b: unknown) => boolean,
	value: unknown,
	partial: object,
): boolean {
	if (!typeIs(value, "table")) {
		return false;
	}

	for (const [key, entryValue] of partial as Map<string, unknown>) {
		if (!containsEntry(equals, value as Record<string, unknown>, [key, entryValue])) {
			return false;
		}
	}

	return true;
}
