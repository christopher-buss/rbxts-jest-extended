import type { jest } from "@rbxts/jest-globals";

export function fail(
	this: jest.MatcherContext,
	_actual: unknown,
	message?: string,
): jest.CustomMatcherResult {
	const { matcherHint } = this.utils;

	return {
		message: () => {
			return message !== undefined && message !== ""
				? message
				: `${matcherHint(".fail", "received", "")}\n\n` + "fails by .fail() assertion";
		},
		pass: false,
	};
}
