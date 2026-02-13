import type { jest } from "@rbxts/jest-globals";

import { isJestMockOrSpy } from "../utils";

export function toHaveBeenCalledOnce(
	this: jest.MatcherContext,
	actual: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	if (!isJestMockOrSpy(actual)) {
		return mockFailResult(this, actual);
	}

	const callCount = (actual as { mock: { calls: Array<unknown> } }).mock.calls.size();
	const pass = callCount === 1;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toHaveBeenCalledOnce")}\n\n` +
						"Expected mock function to have been called any amount of times but one, but it was called exactly once."
				: `${matcherHint(".toHaveBeenCalledOnce")}\n\n` +
						"Expected mock function to have been called exactly once, but it was called:\n" +
						`  ${printReceived(callCount)} times`;
		},
		pass,
	};
}

function mockFailResult(context: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived, printWithType } = context.utils;

	return {
		message: () => {
			return (
				`${matcherHint(".toHaveBeenCalledOnce")}\n\n` +
				`Matcher error: ${printReceived("received")} must be a mock or spy function\n\n${printWithType(
					"Received",
					actual,
					printReceived,
				)}`
			);
		},
		pass: false,
	};
}
