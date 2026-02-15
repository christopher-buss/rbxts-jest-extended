import type { jest } from "@rbxts/jest-globals";

export function toEqualIgnoringWhitespace(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass =
		typeIs(actual, "string") && removeWhitespace(actual) === removeWhitespace(expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toEqualIgnoringWhitespace")}\n\n` +
						"Expected values to not be equal while ignoring white-space (using ===):\n" +
						`Expected: not  ${printExpected(expected)}\n`
				: `${matcherHint(".toEqualIgnoringWhitespace")}\n\n` +
						"Expected values to be equal while ignoring white-space (using ===):\n" +
						`Expected:\n  ${printExpected(expected)}\n\n` +
						`Received:\n  ${printReceived(actual)}`;
		},
		pass,
	};
}

function removeWhitespace(str: string): string {
	const [result] = str.gsub("%s+", "");
	return result;
}
