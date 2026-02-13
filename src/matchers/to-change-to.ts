import type { jest } from "@rbxts/jest-globals";

export function toChangeTo(
	this: jest.MatcherContext,
	actual: unknown,
	checker: () => unknown,
	to: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;
	const before = checker();
	const hint = matcherHint(".toChangeTo", "received", "");
	if (before === to) {
		return originalStateResult(hint, printReceived, before);
	}

	(actual as () => void)();
	const received = checker();
	const pass = received !== before && received === to;
	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toChangeTo", "received", "")}\n\n` +
						`Expected value to not change to ${printReceived(to)}, received:\n` +
						`  ${printReceived(received)}`
				: `${hint}\n\n` +
						`Expected value to change to ${printReceived(to)}, received:\n` +
						`  ${printReceived(received)}`;
		},
		pass,
	};
}

function originalStateResult(
	hint: string,
	printReceived: (value: unknown) => string,
	before: unknown,
): jest.CustomMatcherResult {
	return {
		message: () => {
			return `${hint}\n\nCannot expect a value to change to its original state, received:\n  ${printReceived(before)}`;
		},
		pass: false,
	};
}
