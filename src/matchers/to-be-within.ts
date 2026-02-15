import type { jest } from "@rbxts/jest-globals";

export function toBeWithin(
	this: jest.MatcherContext,
	actual: unknown,
	start: number,
	finish: number,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeIs(actual, "number") && actual >= start && actual < finish;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeWithin")}\n\n` +
						"Expected number to not be within start (inclusive) and end (exclusive):\n" +
						`  start: ${printExpected(start)}  end: ${printExpected(finish)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeWithin")}\n\n` +
						"Expected number to be within start (inclusive) and end (exclusive):\n" +
						`  start: ${printExpected(start)}  end: ${printExpected(finish)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
