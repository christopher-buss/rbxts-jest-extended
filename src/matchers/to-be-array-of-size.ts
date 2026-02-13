import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

import { determinePropertyMessage } from "../utils";

export function toBeArrayOfSize(
	this: jest.MatcherContext,
	actual: unknown,
	expected: number,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = Array.isArray(actual) && actual.size() === expected;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeArrayOfSize")}\n\n` +
						"Expected value to not be an array of size:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  value: ${printReceived(actual)}\n` +
						`  length: ${printReceived(determinePropertyMessage(actual, "length"))}`
				: `${matcherHint(".toBeArrayOfSize")}\n\n` +
						"Expected value to be an array of size:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  value: ${printReceived(actual)}\n` +
						`  length: ${printReceived(determinePropertyMessage(actual, "length"))}`;
		},
		pass,
	};
}
