import type { jest } from "@rbxts/jest-globals";

export function toBeEven(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeOf(actual) === "number" && (actual as number) % 2 === 0;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeEven", "received", "")}\n\n` +
						"Expected value to not be an even number received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeEven", "received", "")}\n\n` +
						"Expected value to be an even number received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
