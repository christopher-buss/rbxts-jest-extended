import type { jest } from "@rbxts/jest-globals";

export function toChangeBy(
	this: jest.MatcherContext,
	actual: unknown,
	checker: () => number,
	by = 1,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const before = checker();
	(actual as () => void)();
	const after = checker();

	const received = after - before;
	const pass = received === by;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toChangeBy", "received", "")}\n\n` +
						`Expected value to not change by ${by}, received:\n` +
						`  ${printReceived(received)}`
				: `${matcherHint(".toChangeBy", "received", "")}\n\n` +
						`Expected value to change by ${by}, received:\n` +
						`  ${printReceived(received)}`;
		},
		pass,
	};
}
