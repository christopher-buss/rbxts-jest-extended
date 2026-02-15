import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

export function toContainKeys(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<string>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass =
		typeIs(actual, "table") && !Array.isArray(actual) && expected.every((key) => key in actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainKeys")}\n\n` +
						"Expected object to not contain all keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainKeys")}\n\n` +
						"Expected object to contain all keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
