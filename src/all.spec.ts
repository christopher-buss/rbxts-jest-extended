import { describe, expect, it } from "@rbxts/jest-globals";

import "./all";

describe("all", () => {
	it("should register every matcher on expect", () => {
		expect.assertions(2);

		expect(true).toBeTrue();
		expect([]).toBeArray();
	});
});
