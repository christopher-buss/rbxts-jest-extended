import type { jest } from "@rbxts/jest-globals";

export function contains(
	equals: (a: unknown, b: unknown) => boolean,
	list: ReadonlyArray<defined>,
	value: unknown,
): boolean {
	return list.findIndex((item) => equals(item, value)) > -1;
}

export function containsEntry(
	equals: (a: unknown, b: unknown) => boolean,
	object: Record<string, unknown>,
	entry: [string, unknown],
): boolean {
	const [key, value] = entry;

	return key in object && equals(object[key], value);
}

export function determinePropertyMessage(
	actual: unknown,
	property: string,
	message = "Not Accessible",
): string {
	if (typeIs(actual, "table")) {
		const result = (actual as Record<string, unknown>)[property];
		if (result !== undefined) {
			return tostring(result);
		}
	}

	return message;
}

/**
 * Mirrors the roblox-ts `instanceof` check, so the compiled Luau does not need
 * the roblox-ts runtime and can run outside a roblox-ts project.
 *
 * @param value - The value to check.
 * @param constructor - The class table, or a table with an `instanceof` method.
 * @returns Whether `value` is an instance of `constructor`.
 */
export function isInstanceOf(value: unknown, constructor: unknown): boolean {
	if (typeIs(constructor, "table")) {
		const custom = (constructor as { instanceof?: unknown }).instanceof;
		if (typeIs(custom, "function")) {
			return (custom as (object: unknown) => boolean)(value);
		}
	}

	if (!typeIs(value, "table")) {
		return false;
	}

	let current = getmetatable(value) as object | undefined;
	while (current !== undefined) {
		if (current === constructor) {
			return true;
		}

		const parent = getmetatable(current) as undefined | { __index?: object };
		current = parent?.__index;
	}

	return false;
}

/**
 * Mirrors `jest.isMockFunction` without a runtime import, so the compiled Luau
 * does not need `@rbxts/jest-globals`.
 *
 * @param value - The value to check.
 * @returns Whether `value` is a Jest mock or spy.
 */
export function isJestMockOrSpy(value: unknown): value is jest.Mock<unknown, Array<unknown>> {
	return (
		typeIs(value, "table") && (value as { _isMockFunction?: unknown })._isMockFunction === true
	);
}
