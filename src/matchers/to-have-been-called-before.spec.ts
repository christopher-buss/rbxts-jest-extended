import { describe, expect, it, jest } from "@rbxts/jest-globals";

import * as matcher from "./to-have-been-called-before";

expect.extend(matcher);

describe(".toHaveBeenCalledBefore", () => {
	it("should pass when first mock was called before second mock", () => {
		expect.assertions(1);

		const [mock1, func1] = jest.fn();
		const [mock2, func2] = jest.fn();
		func1();
		func2();

		expect(mock1).toHaveBeenCalledBefore(mock2);
	});

	it("should fail when first mock was not called", () => {
		expect.assertions(2);

		const [mock1] = jest.fn();
		const [mock2] = jest.fn();

		expect(() => {
			expect(mock1).toHaveBeenCalledBefore(mock2);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when first mock was called but second was not", () => {
		expect.assertions(2);

		const [mock1, func1] = jest.fn();
		const [mock2] = jest.fn();
		func1();

		expect(() => {
			expect(mock1).toHaveBeenCalledBefore(mock2);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when first mock was called after second mock", () => {
		expect.assertions(2);

		const [mock1, func1] = jest.fn();
		const [mock2, func2] = jest.fn();
		func2();
		func1();

		expect(() => {
			expect(mock1).toHaveBeenCalledBefore(mock2);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should pass when first mock was called before multiple calls to second", () => {
		expect.assertions(1);

		const [mock1, func1] = jest.fn();
		const [mock2, func2] = jest.fn();
		func1();
		func2();
		func1();
		func2();

		expect(mock1).toHaveBeenCalledBefore(mock2);
	});

	it("should fail when given first value is not a mock or spy", () => {
		expect.assertions(2);

		const notAMock = () => {};

		const [mock2] = jest.fn();

		expect(() => {
			expect(notAMock).toHaveBeenCalledBefore(mock2);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given second value is not a mock or spy", () => {
		expect.assertions(2);

		const [mock1] = jest.fn();
		const notAMock = () => {};

		expect(() => {
			expect(mock1).toHaveBeenCalledBefore(notAMock);
		}).toThrowErrorMatchingSnapshot();
	});

	describe("failIfNoSecondInvocation is false", () => {
		it("should pass when first mock called but second not called", () => {
			expect.assertions(1);

			const [mock1, func1] = jest.fn();
			const [mock2] = jest.fn();
			func1();

			expect(mock1).toHaveBeenCalledBefore(mock2, false);
		});
	});

	describe("failIfNoSecondInvocation is true", () => {
		it("should fail when first mock called but second not called", () => {
			expect.assertions(2);

			const [mock1, func1] = jest.fn();
			const [mock2] = jest.fn();
			func1();

			expect(() => {
				expect(mock1).toHaveBeenCalledBefore(mock2, true);
			}).toThrowErrorMatchingSnapshot();
		});
	});
});

describe(".never.toHaveBeenCalledBefore", () => {
	it("should pass when first mock was not called", () => {
		expect.assertions(1);

		const [mock1] = jest.fn();
		const [mock2] = jest.fn();

		expect(mock1).never.toHaveBeenCalledBefore(mock2);
	});

	it("should pass when first mock was called after second mock", () => {
		expect.assertions(1);

		const [mock1, func1] = jest.fn();
		const [mock2, func2] = jest.fn();
		func2();
		func1();

		expect(mock1).never.toHaveBeenCalledBefore(mock2);
	});

	it("should fail when first mock was called before second mock", () => {
		expect.assertions(2);

		const [mock1, func1] = jest.fn();
		const [mock2, func2] = jest.fn();
		func1();
		func2();

		expect(() => {
			expect(mock1).never.toHaveBeenCalledBefore(mock2);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should pass when first called but second not called", () => {
		expect.assertions(1);

		const [mock1, func1] = jest.fn();
		const [mock2] = jest.fn();
		func1();

		expect(mock1).never.toHaveBeenCalledBefore(mock2);
	});
});
