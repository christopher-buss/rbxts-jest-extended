import type { jest } from "@rbxts/jest-globals";

export function toBeHexadecimal(
	this: jest.MatcherContext,
	actual: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		typeIs(actual, "string") &&
		(string.match(actual, "^#[%da-fA-F][%da-fA-F][%da-fA-F]$")[0] !== undefined ||
			string.match(
				actual,
				"^#[%da-fA-F][%da-fA-F][%da-fA-F][%da-fA-F][%da-fA-F][%da-fA-F]$",
			)[0] !== undefined);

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
