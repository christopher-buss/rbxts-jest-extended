import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

export function toIncludeSameMembers(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<unknown>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = getPass(this, actual, expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toIncludeSameMembers")}\n\n` +
						"Expected list to not exactly match the members of:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toIncludeSameMembers")}\n\n` +
						"Expected list to have the following members and no more:\n" +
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

	if ((actual as Array<defined>).size() !== (expected as Array<defined>).size()) {
		return false;
	}

	return predicate(
		(a: unknown, b: unknown) => {
			// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
			return context.equals(a, b, context["customTesters"]);
		},
		actual as Array<defined>,
		expected as Array<defined>,
	);
}

function predicate(
	equals: (a: unknown, b: unknown) => boolean,
	actual: Array<defined>,
	expected: Array<defined>,
): boolean {
	const remaining = [...actual];

	for (const expectedValue of expected) {
		const index = remaining.findIndex((actualValue) => equals(expectedValue, actualValue));

		if (index === -1) {
			return false;
		}

		remaining.remove(index);
	}

	return remaining.size() === 0;
}
