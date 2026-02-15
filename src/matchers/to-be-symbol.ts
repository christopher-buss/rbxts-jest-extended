import type { jest } from "@rbxts/jest-globals";

export function toBeSymbol(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint, printReceived } = this.utils;

	const pass = isSymbol(actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeSymbol", "received", "")}\n\n` +
						"Expected value to not be a symbol, received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toBeSymbol", "received", "")}\n\n` +
						"Expected to receive a symbol, received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}

function isSymbol(value: unknown): value is symbol {
	return typeOf(value) === "userdata" && tostring(value).sub(1, 7) === "Symbol(";
}
