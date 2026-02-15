import type { jest } from "@rbxts/jest-globals";

export function toBeFrozen(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
	const { matcherHint } = this.utils;

	const pass = typeIs(actual, "table") && table.isfrozen(actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toBeFrozen", "received", "")}\n\n` +
						"Expected object to not be frozen"
				: `${matcherHint(".toBeFrozen", "received", "")}\n\n` +
						"Expected object to be frozen";
		},
		pass,
	};
}
