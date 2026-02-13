import type { jest } from "@rbxts/jest-globals";

export function toBeEmpty(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		(typeIs(actual, "string") && actual === "") ||
		// eslint-disable-next-line ts/no-unnecessary-condition -- empty tables are ambiguous in Luau
		(typeIs(actual, "table") && next(actual)[0] === undefined);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeEmpty", "received", "")}\n\n` +
						"Expected value to not be empty received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeEmpty", "received", "")}\n\n` +
						"Expected value to be empty received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
