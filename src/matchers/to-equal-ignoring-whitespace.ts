import type { Diff } from "@rbxts-js/jest-diff";
import { DIFF_EQUAL, diffStringsRaw } from "@rbxts-js/jest-diff";
import type { jest } from "@rbxts/jest-globals";

import { printExpected, printReceived } from "../utils/print";

export function toEqualIgnoringWhitespace(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
): jest.CustomMatcherResult {
	const { utils } = this;
	const { EXPECTED_COLOR, matcherHint } = utils;

	const pass =
		typeIs(actual, "string") && removeWhitespace(actual) === removeWhitespace(expected);

	return {
		message: () => {
			if (pass) {
				return (
					`${matcherHint(".never.toEqualIgnoringWhitespace")}\n\n` +
					"Expected values to not be equal while ignoring white-space (using ===):\n" +
					`Expected: not  ${EXPECTED_COLOR(expected)}\n\n`
				);
			}

			const diff = getDiff(tostring(actual), expected);
			return (
				`${matcherHint(".toEqualIgnoringWhitespace")}\n\n` +
				"Expected values to be equal while ignoring white-space (using ===):\n" +
				`Expected:\n  ${printExpected(utils, diff)}\n\n` +
				`Received:\n  ${printReceived(utils, diff)}`
			);
		},
		pass,
	};
}

/**
 * Diffs `received` against `expected`, and marks each part that holds only
 * white-space as equal, so the message does not highlight it.
 *
 * @param received - The received string.
 * @param expected - The expected string.
 * @returns The diff parts.
 */
function getDiff(received: string, expected: string): Array<Diff> {
	const diff = diffStringsRaw(expected, received, false);

	for (const part of diff) {
		if (part[1].match("%S")[0] === undefined) {
			part[0] = DIFF_EQUAL;
		}
	}

	return diff;
}

function removeWhitespace(str: string): string {
	const [result] = str.gsub("%s+", "");
	return result;
}
