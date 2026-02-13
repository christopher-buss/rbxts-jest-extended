import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

import { containsEntry } from "../utils";

export function toIncludeSamePartialMembers(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<unknown>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toIncludeSamePartialMembers")}\n\n` +
						"Expected list to not exactly match the partial members of:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toIncludeSamePartialMembers")}\n\n` +
						"Expected list to have the following partial members and no more:\n" +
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

	const actualArray = actual as Array<defined>;
	const expectedArray = expected as Array<defined>;

	if (actualArray.size() !== expectedArray.size()) {
		return false;
	}

	const equals = (a: unknown, b: unknown): boolean => {
		// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
		return context.equals(a, b, context["customTesters"]);
	};

	return predicate(equals, actualArray, expectedArray);
}

function isPartialMatch(
	equals: (a: unknown, b: unknown) => boolean,
	value: unknown,
	partial: unknown,
): boolean {
	if (!typeIs(partial, "table") || !typeIs(value, "table")) {
		return false;
	}

	for (const [key, entryValue] of partial as Map<string, unknown>) {
		if (!containsEntry(equals, value as Record<string, unknown>, [key, entryValue])) {
			return false;
		}
	}

	return true;
}

function predicate(
	equals: (a: unknown, b: unknown) => boolean,
	actual: Array<defined>,
	expected: Array<defined>,
): boolean {
	const remaining = [...actual];

	for (const expectedPartial of expected) {
		const index = remaining.findIndex((actualValue) => {
			return isPartialMatch(equals, actualValue, expectedPartial);
		});

		if (index === -1) {
			return false;
		}

		remaining.remove(index);
	}

	return remaining.size() === 0;
}
