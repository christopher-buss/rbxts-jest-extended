import type { jest } from "@rbxts/jest-globals";
import RegExp from "@rbxts/regexp";

export function toBeHexadecimal(
	this: jest.MatcherContext,
	actual: unknown,
): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass =
		(typeIs(actual, "string") && longRegex.test(actual)) ||
		(typeIs(actual, "string") && shortRegex.test(actual));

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

const longRegex = RegExp("^#[a-fA-F0-9]{6}$");
const shortRegex = RegExp("^#[a-fA-F0-9]{3}$");
