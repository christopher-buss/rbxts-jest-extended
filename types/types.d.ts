export {};

type ArrayElement<T> = T extends ReadonlyArray<infer E> ? E : unknown;

type AsymmetricMatcher = import("@rbxts/jest-globals").jest.AsymmetricMatcher;

/**
 * An expected `V`, in which any part can be an asymmetric matcher.
 *
 * @template V - The type of the expected value.
 */
type Expected<V> =
	| AsymmetricMatcher
	| V
	| (V extends Callback | Instance ? V : { [K in keyof V]: Expected<V[K]> });

/** Received types that the `toContain*` object matchers always reject. */
type NotObject = boolean | number | ReadonlyArray<unknown> | string | undefined;

type DeclaredKey<T> = T extends NotObject
	? never
	: T extends ReadonlyMap<infer K, unknown>
		? K
		: keyof T;

/**
 * The declared keys of `T`, for completion. Accepts any string, because tests
 * also check that an object does not have a key that its type does not declare.
 *
 * @template T - The received type.
 */
type ObjectKey<T> = DeclaredKey<T> | (string & {});

/**
 * The type of the values in `T`, or `unknown` when `T` declares no keys.
 *
 * @template T - The received type.
 */
type ObjectValue<T> = unknown extends T
	? unknown
	: T extends NotObject
		? never
		: T extends ReadonlyMap<unknown, infer V>
			? Expected<V>
			: [keyof T] extends [never]
				? unknown
				: Expected<T[keyof T]>;

/**
 * A key of `T` together with the type of its own value.
 *
 * @template T - The received type.
 */
type ObjectEntry<T> = unknown extends T
	? readonly [string, unknown]
	: T extends NotObject
		? never
		: T extends ReadonlyMap<infer K, infer V>
			? readonly [K, Expected<V>]
			: [keyof T] extends [never]
				? readonly [string, unknown]
				: { [K in keyof T]-?: readonly [K, Expected<T[K]>] }[keyof T];

interface CustomMatchers<R, T = unknown> {
	/**
	 * Use `.fail` to explicitly force a test to fail with an optional message.
	 *
	 * @example
	 *
	 * ```ts
	 * expect().fail("this test failed");
	 * expect().never.fail();
	 * ```
	 */
	fail: (message?: string) => R;
	/**
	 * Use `.pass` to explicitly force a test to pass with an optional message.
	 *
	 * @example
	 *
	 * ```ts
	 * expect().pass("this test passed");
	 * ```
	 */
	pass: (message?: string) => R;
	/**
	 * Use `.toBeAfter` when checking if a `DateTime` occurs after `date`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(DateTime.now()).toBeAfter(yesterday);
	 * expect(yesterday).never.toBeAfter(DateTime.now());
	 * ```
	 */
	toBeAfter: (date: DateTime) => R;
	/**
	 * Use `.toBeAfterOrEqualTo` when checking if a `DateTime` equals to or
	 * occurs after `date`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(DateTime.now()).toBeAfterOrEqualTo(yesterday);
	 * expect(yesterday).never.toBeAfterOrEqualTo(DateTime.now());
	 * ```
	 */
	toBeAfterOrEqualTo: (date: DateTime) => R;
	/**
	 * Use `.toBeArray` when checking if a value is an `Array`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(items).toBeArray();
	 * expect(count).never.toBeArray();
	 * ```
	 */
	toBeArray: () => R;
	/**
	 * Use `.toBeArrayOfSize` when checking if a value is an `Array` of size x.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([1, 2, 3]).toBeArrayOfSize(3);
	 * expect([]).never.toBeArrayOfSize(1);
	 * ```
	 */
	toBeArrayOfSize: (size: number) => R;
	/**
	 * Use `.toBeBefore` when checking if a `DateTime` occurs before `date`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(yesterday).toBeBefore(DateTime.now());
	 * expect(DateTime.now()).never.toBeBefore(yesterday);
	 * ```
	 */
	toBeBefore: (date: DateTime) => R;
	/**
	 * Use `.toBeBeforeOrEqualTo` when checking if a `DateTime` equals to or
	 * occurs before `date`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(yesterday).toBeBeforeOrEqualTo(DateTime.now());
	 * expect(DateTime.now()).never.toBeBeforeOrEqualTo(yesterday);
	 * ```
	 */
	toBeBeforeOrEqualTo: (date: DateTime) => R;
	/**
	 * Use `.toBeBetween` when checking if a `DateTime` occurs between
	 * `startDate` and `endDate` (inclusive).
	 *
	 * @example
	 *
	 * ```ts
	 * expect(eventTime).toBeBetween(startTime, endTime);
	 * expect(eventTime).never.toBeBetween(startTime, endTime);
	 * ```
	 */
	toBeBetween: (startDate: DateTime, endDate: DateTime) => R;
	/**
	 * Use `.toBeBoolean` when checking if a value is a `boolean`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(isActive).toBeBoolean();
	 * expect(count).never.toBeBoolean();
	 * ```
	 */
	toBeBoolean: () => R;
	/**
	 * Use `.toBeDate` when checking if a value is a `DateTime`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(DateTime.now()).toBeDate();
	 * expect("not a date").never.toBeDate();
	 * ```
	 */
	toBeDate: () => R;
	/**
	 * Use `.toBeEmpty` when checking if a `String` `''`, `Array` `[]`, or
	 * `Object` `{}` is empty.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("").toBeEmpty();
	 * expect([]).toBeEmpty();
	 * expect({}).toBeEmpty();
	 * expect("hello").never.toBeEmpty();
	 * ```
	 */
	toBeEmpty: () => R;
	/**
	 * Use `.toBeEmptyObject` when checking if a value is an empty `Object`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({}).toBeEmptyObject();
	 * expect({ key: "value" }).never.toBeEmptyObject();
	 * ```
	 */
	toBeEmptyObject: () => R;
	/**
	 * Use `.toBeEven` when checking if a value is an even `Number`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(value).toBeEven();
	 * expect(oddNumber).never.toBeEven();
	 * ```
	 */
	toBeEven: () => R;
	/**
	 * Use `.toBeFalse` when checking a value is equal (`===`) to `false`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(hasErrors).toBeFalse();
	 * expect(isLoggedIn).never.toBeFalse();
	 * ```
	 */
	toBeFalse: () => R;
	/**
	 * Use `.toBeFinite` when checking if a value is a finite `Number`, not
	 * `NaN` or `Infinity`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(score).toBeFinite();
	 * expect(math.huge).never.toBeFinite();
	 * ```
	 */
	toBeFinite: () => R;
	/**
	 * Use `.toBeFrozen` when checking if an object is frozen.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(table.freeze(config)).toBeFrozen();
	 * expect(mutableObj).never.toBeFrozen();
	 * ```
	 */
	toBeFrozen: () => R;
	/**
	 * Use `.toBeFunction` when checking if a value is a `function`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(onClick).toBeFunction();
	 * expect(value).never.toBeFunction();
	 * ```
	 */
	toBeFunction: () => R;
	/**
	 * Use `.toBeHexadecimal` when checking if a value is a valid HTML
	 * hexadecimal color.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("#ECECEC").toBeHexadecimal();
	 * expect("not-hex").never.toBeHexadecimal();
	 * ```
	 */
	toBeHexadecimal: () => R;
	/**
	 * Use `.toBeInRange` when checking if an array has all elements in range
	 * min (inclusive) and max (exclusive).
	 *
	 * @example
	 *
	 * ```ts
	 * expect([4, 5, 7, 9]).toBeInRange(4, 10);
	 * expect([4, 5, 11]).never.toBeInRange(4, 10);
	 * ```
	 */
	toBeInRange: (min: number, max: number) => R;
	/**
	 * Use `.toBeInteger` when checking if a value is an integer.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(count).toBeInteger();
	 * expect(1.5).never.toBeInteger();
	 * ```
	 */
	toBeInteger: () => R;
	/**
	 * Use `.toBeNegative` when checking if a value is a negative `Number`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(balance).toBeNegative();
	 * expect(count).never.toBeNegative();
	 * ```
	 */
	toBeNegative: () => R;
	/**
	 * Use `.toBeNumber` when checking if a value is a `number`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(count).toBeNumber();
	 * expect(name).never.toBeNumber();
	 * ```
	 */
	toBeNumber: () => R;
	/**
	 * Use `.toBeObject` when checking if a value is an `Object`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(config).toBeObject();
	 * expect(count).never.toBeObject();
	 * ```
	 */
	toBeObject: () => R;
	/**
	 * Use `.toBeOdd` when checking if a value is an odd `Number`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(value).toBeOdd();
	 * expect(evenNumber).never.toBeOdd();
	 * ```
	 */
	toBeOdd: () => R;
	/**
	 * Use `.toBeOneOf` when checking if a value is a member of a given `Array`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(1).toBeOneOf([1, 2, 3]);
	 * expect(4).never.toBeOneOf([1, 2, 3]);
	 * ```
	 */
	toBeOneOf: (members: ReadonlyArray<T>) => R;
	/**
	 * Use `.toBePositive` when checking if a value is a positive `Number`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(count).toBePositive();
	 * expect(balance).never.toBePositive();
	 * ```
	 */
	toBePositive: () => R;
	/**
	 * Use `.toBeString` when checking if a value is a `string`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(name).toBeString();
	 * expect(count).never.toBeString();
	 * ```
	 */
	toBeString: () => R;
	/**
	 * Use `.toBeSymbol` when checking if a value is a `Symbol`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(Symbol("test")).toBeSymbol();
	 * expect("not a symbol").never.toBeSymbol();
	 * ```
	 */
	toBeSymbol: () => R;
	/**
	 * Use `.toBeTrue` when checking a value is equal (`===`) to `true`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(isLoggedIn).toBeTrue();
	 * expect(hasErrors).never.toBeTrue();
	 * ```
	 */
	toBeTrue: () => R;
	/**
	 * Use `.toBeValidDate` when checking if a value is a valid `DateTime`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(DateTime.now()).toBeValidDate();
	 * expect("not a date").never.toBeValidDate();
	 * ```
	 */
	toBeValidDate: () => R;
	/**
	 * Use `.toBeWithin` when checking if a number is in between the given
	 * bounds of: start (inclusive) and end (exclusive).
	 *
	 * @example
	 *
	 * ```ts
	 * expect(5).toBeWithin(1, 10);
	 * expect(10).never.toBeWithin(1, 10);
	 * ```
	 */
	toBeWithin: (start: number, end: number) => R;
	/**
	 * Use `.toChange` when checking if a value has changed after calling a
	 * mutator function.
	 *
	 * @example
	 *
	 * ```ts
	 * let count = 0;
	 * expect(() => {
	 * 	count += 1;
	 * }).toChange(() => count);
	 * expect(() => count).never.toChange(() => count);
	 * ```
	 */
	toChange: (checker: () => unknown) => R;
	/**
	 * Use `.toChangeBy` when checking if a value changed by a specific amount
	 * after calling a mutator function.
	 *
	 * @example
	 *
	 * ```ts
	 * let count = 0;
	 * expect(() => {
	 * 	count += 5;
	 * }).toChangeBy(() => count, 5);
	 * expect(() => {
	 * 	count += 1;
	 * }).never.toChangeBy(() => count, 5);
	 * ```
	 */
	toChangeBy: (checker: () => number, by?: number) => R;
	/**
	 * Use `.toChangeTo` when checking if a value changed to a specific value
	 * after calling a mutator function.
	 *
	 * @example
	 *
	 * ```ts
	 * let status = "idle";
	 * expect(() => {
	 * 	status = "active";
	 * }).toChangeTo(() => status, "active");
	 * expect(() => status).never.toChangeTo(() => status, "done");
	 * ```
	 */
	toChangeTo: (checker: () => unknown, to: unknown) => R;
	/**
	 * Use `.toContainAllEntries` when checking if an object only contains all
	 * of the provided entries.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar" }).toContainAllEntries([
	 * 	["a", "foo"],
	 * 	["b", "bar"],
	 * ]);
	 * expect({ a: "foo", b: "bar" }).never.toContainAllEntries([["a", "foo"]]);
	 * ```
	 */
	toContainAllEntries: (entries: ReadonlyArray<ObjectEntry<T>>) => R;
	/**
	 * Use `.toContainAllKeys` when checking if an object only contains all of
	 * the provided keys.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "hello", b: "world" }).toContainAllKeys(["a", "b"]);
	 * expect({ a: "hello", b: "world" }).never.toContainAllKeys(["a"]);
	 * ```
	 */
	toContainAllKeys: (keys: ReadonlyArray<ObjectKey<T>>) => R;
	/**
	 * Use `.toContainAllValues` when checking if an object only contains all of
	 * the provided values.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar" }).toContainAllValues(["foo", "bar"]);
	 * expect({ a: "foo", b: "bar" }).never.toContainAllValues(["foo"]);
	 * ```
	 */
	toContainAllValues: (values: ReadonlyArray<ObjectValue<T>>) => R;
	/**
	 * Use `.toContainAnyEntries` when checking if an object contains at least
	 * one of the provided entries.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar" }).toContainAnyEntries([
	 * 	["a", "foo"],
	 * 	["c", "baz"],
	 * ]);
	 * expect({ a: "foo" }).never.toContainAnyEntries([
	 * 	["b", "bar"],
	 * 	["c", "baz"],
	 * ]);
	 * ```
	 */
	toContainAnyEntries: (entries: ReadonlyArray<ObjectEntry<T>>) => R;
	/**
	 * Use `.toContainAnyKeys` when checking if an object contains at least one
	 * of the provided keys.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ name: "Steve", age: 37 }).toContainAnyKeys(["name"]);
	 * expect({ name: "Steve" }).never.toContainAnyKeys(["occupation"]);
	 * ```
	 */
	toContainAnyKeys: (keys: ReadonlyArray<ObjectKey<T>>) => R;
	/**
	 * Use `.toContainAnyValues` when checking if an object contains at least
	 * one of the provided values.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar" }).toContainAnyValues(["foo", "baz"]);
	 * expect({ a: "foo" }).never.toContainAnyValues(["bar", "baz"]);
	 * ```
	 */
	toContainAnyValues: (values: ReadonlyArray<ObjectValue<T>>) => R;
	/**
	 * Use `.toContainEntries` when checking if an object contains all of the
	 * provided entries.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar" }).toContainEntries([
	 * 	["a", "foo"],
	 * 	["b", "bar"],
	 * ]);
	 * expect({ a: "foo" }).never.toContainEntries([
	 * 	["a", "foo"],
	 * 	["b", "bar"],
	 * ]);
	 * ```
	 */
	toContainEntries: (entries: ReadonlyArray<ObjectEntry<T>>) => R;
	/**
	 * Use `.toContainEntry` when checking if an object contains the provided
	 * entry.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar" }).toContainEntry(["a", "foo"]);
	 * expect({ a: "foo" }).never.toContainEntry(["a", "bar"]);
	 * ```
	 */
	toContainEntry: (entry: ObjectEntry<T>) => R;
	/**
	 * Use `.toContainKey` when checking if an object contains the provided key.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ name: "Steve" }).toContainKey("name");
	 * expect({ name: "Steve" }).never.toContainKey("age");
	 * ```
	 */
	toContainKey: (key: ObjectKey<T>) => R;
	/**
	 * Use `.toContainKeys` when checking if an object has all of the provided
	 * keys.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar", c: "baz" }).toContainKeys(["b", "c"]);
	 * expect({ a: "foo" }).never.toContainKeys(["a", "d"]);
	 * ```
	 */
	toContainKeys: (keys: ReadonlyArray<ObjectKey<T>>) => R;
	/**
	 * Use `.toContainValue` when checking if an object contains the provided
	 * value.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ name: "Steve" }).toContainValue("Steve");
	 * expect({ name: "Steve" }).never.toContainValue("John");
	 * ```
	 */
	toContainValue: (value: ObjectValue<T>) => R;
	/**
	 * Use `.toContainValues` when checking if an object contains all of the
	 * provided values.
	 *
	 * @example
	 *
	 * ```ts
	 * expect({ a: "foo", b: "bar" }).toContainValues(["foo", "bar"]);
	 * expect({ a: "foo" }).never.toContainValues(["foo", "baz"]);
	 * ```
	 */
	toContainValues: (values: ReadonlyArray<ObjectValue<T>>) => R;
	/**
	 * Use `.toEndWith` when checking if a `String` ends with a given `String`
	 * suffix.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("hello world").toEndWith("world");
	 * expect("hello world").never.toEndWith("hello");
	 * ```
	 */
	toEndWith: (suffix: string) => R;
	/**
	 * Use `.toEqualCaseInsensitive` when checking if a string is equal (`===`)
	 * to another ignoring the casing of both strings.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("HELLO WORLD").toEqualCaseInsensitive("hello world");
	 * expect("hello").never.toEqualCaseInsensitive("world");
	 * ```
	 */
	toEqualCaseInsensitive: (value: string) => R;
	/**
	 * Use `.toEqualIgnoringWhitespace` when checking if a `String` is equal
	 * (`===`) to given `String` ignoring white-space.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("hello  world").toEqualIgnoringWhitespace("hello world");
	 * expect("hello").never.toEqualIgnoringWhitespace("world");
	 * ```
	 */
	toEqualIgnoringWhitespace: (value: string) => R;
	/**
	 * Use `.toHaveBeenCalledAfter` when checking if a `Mock` was called after
	 * another `Mock`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(mockFn1).toHaveBeenCalledAfter(mockFn2);
	 * expect(mockFn1).never.toHaveBeenCalledAfter(mockFn2);
	 * ```
	 */
	toHaveBeenCalledAfter: (mock: unknown, failIfNoFirstInvocation?: boolean) => R;
	/**
	 * Use `.toHaveBeenCalledBefore` when checking if a `Mock` was called before
	 * another `Mock`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(mockFn1).toHaveBeenCalledBefore(mockFn2);
	 * expect(mockFn1).never.toHaveBeenCalledBefore(mockFn2);
	 * ```
	 */
	toHaveBeenCalledBefore: (mock: unknown, failIfNoSecondInvocation?: boolean) => R;
	/**
	 * Use `.toHaveBeenCalledExactlyOnceWith` to check if a `Mock` was called
	 * exactly one time with the expected value.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(mockFn).toHaveBeenCalledExactlyOnceWith("hello");
	 * expect(mockFn).never.toHaveBeenCalledExactlyOnceWith("hello");
	 * ```
	 */
	toHaveBeenCalledExactlyOnceWith: (...args: Array<unknown>) => R;
	/**
	 * Use `.toHaveBeenCalledOnce` to check if a `Mock` was called exactly one
	 * time.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(mockFn).toHaveBeenCalledOnce();
	 * expect(mockFn).never.toHaveBeenCalledOnce();
	 * ```
	 */
	toHaveBeenCalledOnce: () => R;
	/**
	 * Use `.toInclude` when checking if a `String` includes the given `String`
	 * substring.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("hello world").toInclude("llo");
	 * expect("hello world").never.toInclude("foo");
	 * ```
	 */
	toInclude: (substring: string) => R;
	/**
	 * Use `.toIncludeAllMembers` when checking if an `Array` contains all of
	 * the same members of a given set.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([1, 2, 3]).toIncludeAllMembers([2, 1, 3]);
	 * expect([1, 2, 3]).never.toIncludeAllMembers([4, 5, 6]);
	 * ```
	 */
	toIncludeAllMembers: <E = unknown>(members: E | ReadonlyArray<E>) => R;
	/**
	 * Use `.toIncludeAllPartialMembers` when checking if an `Array` contains
	 * all the same partial members of a given set.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([{ baz: "qux", foo: "bar" }]).toIncludeAllPartialMembers([{ foo: "bar" }]);
	 * expect([{ foo: "bar" }]).never.toIncludeAllPartialMembers([{ foo: "qux" }]);
	 * ```
	 */
	toIncludeAllPartialMembers: (members: ReadonlyArray<Partial<ArrayElement<T>>>) => R;
	/**
	 * Use `.toIncludeAnyMembers` when checking if an `Array` contains any of
	 * the members of a given set.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([1, 2, 3]).toIncludeAnyMembers([2, 3, 4]);
	 * expect([1, 2, 3]).never.toIncludeAnyMembers([4, 5, 6]);
	 * ```
	 */
	toIncludeAnyMembers: (members: ReadonlyArray<unknown>) => R;
	/**
	 * Use `.toIncludeMultiple` when checking if a `String` includes all of the
	 * given substrings.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("hello world").toIncludeMultiple(["hello", "world"]);
	 * expect("hello world").never.toIncludeMultiple(["hello", "bob"]);
	 * ```
	 */
	toIncludeMultiple: (substrings: ReadonlyArray<string>) => R;
	/**
	 * Use `.toIncludeRepeated` when checking if a `String` includes the given
	 * `String` substring the correct number of times.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("hello world").toIncludeRepeated("l", 3);
	 * expect("hello world").never.toIncludeRepeated("l", 1);
	 * ```
	 */
	toIncludeRepeated: (substring: string, times: number) => R;
	/**
	 * Use `.toIncludeSameMembers` when checking if two arrays contain equal
	 * values, in any order.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([1, 2, 3]).toIncludeSameMembers([3, 1, 2]);
	 * expect([1, 2, 3]).never.toIncludeSameMembers([1, 2]);
	 * ```
	 */
	toIncludeSameMembers: <E = unknown>(members: ReadonlyArray<ArrayElement<E>>) => R;
	/**
	 * Use `.toIncludeSamePartialMembers` when checking if an `Array` contains
	 * exactly the same partial members as a given set, in any order.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([{ baz: "qux", foo: "bar" }]).toIncludeSamePartialMembers([{ foo: "bar" }]);
	 * expect([{ a: 1 }, { b: 2 }]).never.toIncludeSamePartialMembers([{ a: 1 }]);
	 * ```
	 */
	toIncludeSamePartialMembers: (members: ReadonlyArray<Partial<ArrayElement<T>>>) => R;
	/**
	 * Use `.toPartiallyContain` when checking if any array value matches the
	 * partial member.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([{ baz: "qux", foo: "bar" }]).toPartiallyContain({
	 * 	foo: "bar",
	 * });
	 * expect([{ a: 1 }]).never.toPartiallyContain({ b: 2 });
	 * ```
	 */
	toPartiallyContain: (member: Partial<ArrayElement<T>>) => R;
	/**
	 * Use `.toSatisfy` when you want to use a custom matcher by supplying a
	 * predicate function that returns a `Boolean`.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(2).toSatisfy((value) => value === 2);
	 * expect(3).never.toSatisfy((value) => value === 2);
	 * ```
	 */
	toSatisfy: (predicate: (x: T) => boolean) => R;
	/**
	 * Use `.toSatisfyAll` when you want to use a custom matcher by supplying a
	 * predicate function that returns a `Boolean` for all values in an array.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([1, 3, 5, 7]).toSatisfyAll((value) => value % 2 === 1);
	 * expect([1, 3, 4, 5]).never.toSatisfyAll((value) => value % 2 === 1);
	 * ```
	 */
	toSatisfyAll: (predicate: (x: ArrayElement<T>) => boolean) => R;
	/**
	 * Use `.toSatisfyAny` when you want to use a custom matcher by supplying a
	 * predicate function that returns `true` for any matching value in an
	 * array.
	 *
	 * @example
	 *
	 * ```ts
	 * expect([2, 3, 6, 8]).toSatisfyAny((value) => value % 2 === 1);
	 * expect([2, 4, 6, 8]).never.toSatisfyAny((value) => value % 2 === 1);
	 * ```
	 */
	toSatisfyAny: (predicate: (x: ArrayElement<T>) => boolean) => R;
	/**
	 * Use `.toStartWith` when checking if a `String` starts with a given
	 * `String` prefix.
	 *
	 * @example
	 *
	 * ```ts
	 * expect("hello world").toStartWith("hello");
	 * expect("hello world").never.toStartWith("world");
	 * ```
	 */
	toStartWith: (prefix: string) => R;
	/**
	 * Use `.toThrowWithMessage` when checking if a callback function throws an
	 * error of a given type with a given error message.
	 *
	 * @example
	 *
	 * ```ts
	 * expect(() => {
	 * 	throw new CustomError("oops");
	 * }).toThrowWithMessage(CustomError, "oops");
	 * expect(() => {
	 * 	throw new CustomError("oops");
	 * }).never.toThrowWithMessage(OtherError, "oops");
	 * ```
	 */

	toThrowWithMessage: (
		type: new (...args: Array<never>) => { message: string },
		message: import("@rbxts/regexp") | string,
	) => R;
}

declare module "@rbxts/jest-globals" {
	namespace jest {
		interface Expect extends CustomMatchers<unknown> {}
		interface InverseAsymmetricMatchers extends Expect {}

		// eslint-disable-next-line ts/no-empty-object-type -- must match upstream Matchers signature
		interface Matchers<R, T = {}> extends CustomMatchers<R, T> {}

		// Jest v29 adds customTesters to MatcherContext. Our runtime (v27) does
		// not support this yet, but we forward the value to this.equals() so it
		// will work if the runtime is upgraded.
		interface MatcherUtils {
			customTesters?: Array<EqualityTester>;
		}
	}
}
