import type { jest } from "@rbxts/jest-globals";

export function toIncludeRepeated(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
	occurrences: number,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeIs(actual, "string") && countOccurrences(actual, expected) === occurrences;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toIncludeRepeated")}\n\n` +
						`Expected string to not include repeated ${occurrences} times:\n` +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toIncludeRepeated")}\n\n` +
						`Expected string to include repeated ${occurrences} times:\n` +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}

function countOccurrences(haystack: string, needle: string): number {
	let count = 0;
	let startPosition = 1;

	for (;;) {
		const [foundPosition] = haystack.find(needle, startPosition, true);

		if (foundPosition === undefined) {
			break;
		}

		count++;
		startPosition = foundPosition + needle.size();
	}

	return count;
}
