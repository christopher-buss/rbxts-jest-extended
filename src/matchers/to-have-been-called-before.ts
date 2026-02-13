import type { jest } from "@rbxts/jest-globals";

import { isJestMockOrSpy } from "../utils";

const HINT = ".toHaveBeenCalledBefore";
const NEVER_HINT = ".never.toHaveBeenCalledBefore";

interface MockType {
	mock: { invocationCallOrder: Array<number> };
}

export function toHaveBeenCalledBefore(
	this: jest.MatcherContext,
	actual: unknown,
	expected: unknown,
	failIfNoSecondInvocation = true,
): jest.CustomMatcherResult {
	if (!isJestMockOrSpy(actual)) {
		return mockFailResult(this, actual, true);
	}

	if (!isJestMockOrSpy(expected)) {
		return mockFailResult(this, expected, false);
	}

	return getResult(this, actual, expected, failIfNoSecondInvocation);
}

function checkOrder(
	firstOrder: Array<number>,
	secondOrder: Array<number>,
	failIfNoSecondInvocation: boolean,
): boolean {
	if (firstOrder.size() === 0) {
		return false;
	}

	if (secondOrder.size() === 0) {
		return !failIfNoSecondInvocation;
	}

	return smallest(firstOrder) < smallest(secondOrder);
}

function getResult(
	context: jest.MatcherContext,
	actual: unknown,
	expected: unknown,
	failIfNoSecondInvocation: boolean,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = context.utils;
	const firstOrder = (actual as MockType).mock.invocationCallOrder;
	const secondOrder = (expected as MockType).mock.invocationCallOrder;
	const pass = checkOrder(firstOrder, secondOrder, failIfNoSecondInvocation);

	return {
		message: () => {
			const hint = pass ? NEVER_HINT : HINT;
			const verb = pass ? "not have been" : "have been";
			return (
				`${matcherHint(hint)}\n\n` +
				`Expected first mock to ${verb} called before, invocationCallOrder:\n` +
				`  ${printExpected(firstOrder)}\n` +
				"Received second mock with invocationCallOrder:\n" +
				`  ${printReceived(secondOrder)}`
			);
		},
		pass,
	};
}

function mockFailResult(
	context: jest.MatcherContext,
	value: unknown,
	isReceived: boolean,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived, printWithType } = context.utils;
	const label = isReceived ? "received" : "expected";
	const printFunc = isReceived ? printReceived : printExpected;
	const typeLabel = isReceived ? "Received" : "Expected";

	return {
		message: () => {
			return (
				`${matcherHint(HINT)}\n\n` +
				`Matcher error: ${printFunc(label)} must be a mock or spy function\n\n${printWithType(
					typeLabel,
					value,
					printFunc,
				)}`
			);
		},
		pass: false,
	};
}

function smallest(values: Array<number>): number {
	let result = math.huge;

	for (const value of values) {
		if (value < result) {
			result = value;
		}
	}

	return result;
}
