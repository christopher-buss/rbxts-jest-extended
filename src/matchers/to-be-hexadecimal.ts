import type { jest } from "@rbxts/jest-globals";

const HEX = "[a-fA-F0-9]";
const SHORT_PATTERN = `^#${HEX}${HEX}${HEX}$`;
const LONG_PATTERN = `^#${HEX}${HEX}${HEX}${HEX}${HEX}${HEX}$`;

export function toBeHexadecimal(
	this: jest.MatcherContext,
	actual: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		typeIs(actual, "string") &&
		(actual.match(LONG_PATTERN)[0] !== undefined ||
			actual.match(SHORT_PATTERN)[0] !== undefined);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeHexadecimal", "received", "")}\n\n` +
						"Expected value to not be a hexadecimal, received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeHexadecimal", "received", "")}\n\n` +
						"Expected value to be a hexadecimal, received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
