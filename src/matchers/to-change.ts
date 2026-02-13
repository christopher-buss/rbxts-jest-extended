import type { jest } from "@rbxts/jest-globals";

export function toChange(
	this: jest.MatcherContext,
	actual: unknown,
	expected: () => unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const before = expected();
	(actual as () => void)();
	const received = expected();

	const pass = received !== before;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toChange", "received", "")}\n\n` +
						"Expected value to not change, received:\n" +
						`  ${printReceived(received)}`
				: `${matcherHint(".toChange", "received", "")}\n\n` +
						"Expected value to change, received:\n" +
						`  ${printReceived(received)}`;
		},
		pass,
	};
}
