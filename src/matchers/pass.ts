import type { jest } from "@rbxts/jest-globals";

export function pass(
	this: jest.MatcherContext,
	_actual: unknown,
	message?: string,
): jest.CustomMatcherResult {
	const { matcherHint } = this.utils;

	return {
		message: () => {
			return message !== undefined && message !== ""
				? message
				: `${matcherHint(".pass", "received", "")}\n\n` + "passes by .pass() assertion";
		},
		pass: true,
	};
}
