import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-equal-ignoring-whitespace";

expect.extend(matcher);

const SQL_QUERY = 'SELECT * from TABLE WHERE CONDITION = "5"';

describe(".toEqualIgnoringWhitespace", () => {
	it("should pass if strings are equal ignoring white-space", () => {
		expect.assertions(3);

		expect(SQL_QUERY).toEqualIgnoringWhitespace(
			'  SELECT * from TABLE   WHERE CONDITION = "5"  ',
		);

		// cspell:disable-next-line -- concatenated SQL without spaces
		expect(SQL_QUERY).toEqualIgnoringWhitespace('SELECT*fromTABLEWHERECONDITION="5"');

		expect("  hello   world  ").toEqualIgnoringWhitespace("hello world");
	});

	it("should fail when strings are not equal ignoring white-space", () => {
		expect.assertions(2);

		expect(() => {
			expect(".class { cssRule: value; }").toEqualIgnoringWhitespace(
				"#id { cssRule: value; }",
			);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toEqualIgnoringWhitespace", () => {
	it("should pass if strings are not equal ignoring white-space", () => {
		expect.assertions(3);

		expect(SQL_QUERY).never.toEqualIgnoringWhitespace(
			'WHERE CONDITION = "5" SELECT * from TABLE',
		);

		expect(SQL_QUERY).never.toEqualIgnoringWhitespace(
			'SELECT * from TABLE WHERE CONDITION = "555"',
		);

		expect(SQL_QUERY).never.toEqualIgnoringWhitespace('WHERE CONDITION = "5"');
	});

	it("should fail when strings match ignoring white-space", () => {
		expect.assertions(2);

		expect(() => {
			expect(".class { cssRule: value; }").never.toEqualIgnoringWhitespace(
				".class  {  cssRule:  value;  }",
			);
		}).toThrowErrorMatchingSnapshot();
	});
});
