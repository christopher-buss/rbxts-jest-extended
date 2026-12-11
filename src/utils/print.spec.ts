import { diffStringsRaw } from "@rbxts-js/jest-diff";
import { describe, expect, it } from "@rbxts/jest-globals";

import { printExpected, printReceived, tokenize } from "./print";

const MARKER_UTILS = {
	EXPECTED_COLOR: (value: string) => `<e>${value}</e>`,
	INVERTED_COLOR: (value: string) => `<i>${value}</i>`,
	RECEIVED_COLOR: (value: string) => `<r>${value}</r>`,
};

describe("print-util module", () => {
	it("should invert only the deleted tokens of the expected string", () => {
		expect.assertions(1);

		const diff = diffStringsRaw("#id { a }", ".class { a }", false);

		expect(printExpected(MARKER_UTILS, diff)).toBe(
			"<i><e>#id</e></i> <e>{</e> <e>a</e> <e>}</e>",
		);
	});

	it("should invert only the inserted tokens of the received string", () => {
		expect.assertions(1);

		const diff = diffStringsRaw("#id { a }", ".class { a }", false);

		expect(printReceived(MARKER_UTILS, diff)).toBe(
			"<i><r>.class</r></i> <r>{</r> <r>a</r> <r>}</r>",
		);
	});

	it("should tokenize given string", () => {
		expect.assertions(1);

		const tokens = tokenize("This function \n creates tokens \t keeping white-space intact.");

		expect(tokens).toStrictEqual([
			{ isWhitespace: false, value: "This" },
			{ isWhitespace: true, value: " " },
			{ isWhitespace: false, value: "function" },
			{ isWhitespace: true, value: " \n " },
			{ isWhitespace: false, value: "creates" },
			{ isWhitespace: true, value: " " },
			{ isWhitespace: false, value: "tokens" },
			{ isWhitespace: true, value: " \t " },
			{ isWhitespace: false, value: "keeping" },
			{ isWhitespace: true, value: " " },
			{ isWhitespace: false, value: "white-space" },
			{ isWhitespace: true, value: " " },
			{ isWhitespace: false, value: "intact." },
		]);
	});
});
