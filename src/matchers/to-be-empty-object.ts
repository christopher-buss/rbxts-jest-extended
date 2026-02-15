import type { jest } from "@rbxts/jest-globals";

export function toBeEmptyObject(
	this: jest.MatcherContext,
	actual: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	// eslint-disable-next-line ts/no-unnecessary-condition -- empty tables are ambiguous in Luau
	const pass = typeIs(actual, "table") && next(actual)[0] === undefined;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeEmptyObject", "received", "")}\n\n` +
						"Expected value to not be an empty object, received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeEmptyObject", "received", "")}\n\n` +
						"Expected value to be an empty object, received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
