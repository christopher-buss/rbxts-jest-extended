import type { jest } from "@rbxts/jest-globals";
import { Array } from "@rbxts/luau-polyfill";

export function toBeObject(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = typeIs(actual, "table") && !isNonEmptyArray(actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeObject", "received", "")}\n\n` +
						"Expected value to not be an object, received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeObject", "received", "")}\n\n` +
						"Expected value to be an object, received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}

function isNonEmptyArray(value: object): boolean {
	// eslint-disable-next-line ts/no-unnecessary-condition -- empty tables are ambiguous in Luau
	return next(value)[0] !== undefined && Array.isArray(value);
}
