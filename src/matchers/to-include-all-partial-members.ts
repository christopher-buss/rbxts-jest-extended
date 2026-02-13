import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

import { containsEntry } from "../utils";

export function toIncludeAllPartialMembers(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<unknown>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toIncludeAllPartialMembers")}\n\n` +
						"Expected list to not have all of the following partial members:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toIncludeAllPartialMembers")}\n\n` +
						"Expected list to have all of the following partial members:\n" +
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

	const equals = (a: unknown, b: unknown): boolean => {
		// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
		return context.equals(a, b, context["customTesters"]);
	};

	return (expected as Array<defined>).every((partial) => {
		return isPartialMatch(equals, actual as Array<defined>, partial);
	});
}

function isPartialMatch(
	equals: (a: unknown, b: unknown) => boolean,
	list: Array<defined>,
	partial: unknown,
): boolean {
	if (!typeIs(partial, "table")) {
		return false;
	}

	return list.some((value) => {
		if (!typeIs(value, "table")) {
			return false;
		}

		for (const [key, entryValue] of partial as Map<string, unknown>) {
			if (!containsEntry(equals, value as Record<string, unknown>, [key, entryValue])) {
				return false;
			}
		}

		return true;
	});
}
