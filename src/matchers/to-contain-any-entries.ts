import type { jest } from "@rbxts/jest-globals";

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
	if (!typeIs(actual, "table")) {
		return false;
	}

	const entries: Array<defined> = [];
	for (const [key, value] of actual as Map<string, unknown>) {
		entries.push([key, value] as defined);
	}

	return expected.some((entry) => {
		return contains(
			(a: unknown, b: unknown) => {
				// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
				return context.equals(a, b, context["customTesters"]);
			},
			entries,
			entry,
		);
	});
}
