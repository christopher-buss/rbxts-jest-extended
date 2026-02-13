import type { jest } from "@rbxts/jest-globals";

export function toBeInRange(
	this: jest.MatcherContext,
	actual: unknown,
	min: number,
	max: number,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	let outOfRange: unknown;

	if (typeIs(actual, "table")) {
		for (const value of actual as Array<unknown>) {
			if (!typeIs(value, "number") || value < min || value >= max) {
				outOfRange = value;
				break;
			}
		}
	}

	const pass = typeIs(actual, "table") && outOfRange === undefined;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeInRange")}\n\n` +
						`Expected Array to not be in range ${printExpected(min)}, ${printExpected(max)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeInRange")}\n\n` +
						`Expected: Array elements to be in range (${printExpected(min)}, ${printExpected(max)})\n` +
						`Received: Array element out of range ${printReceived(outOfRange)}`;
		},
		pass,
	};
}
