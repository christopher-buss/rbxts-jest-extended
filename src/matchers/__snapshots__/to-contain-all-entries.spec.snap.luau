-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainAllEntries should fail when object only contains all given entries 1]=] ] = [=[

"expect(received).never.toContainAllEntries(expected)

Expected object to not only contain all of the given entries:
  {{\"b\", \"bar\"}, {\"a\", \"foo\"}, {\"c\", \"baz\"}}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainAllEntries should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainAllEntries(expected)

Expected object to only contain all of the given entries:
  {{\"a\", \"foo\"}, {\"b\", \"bar\"}, {\"c\", \"baz\"}}
Received:
  {\"foo\", \"bar\", \"baz\"}"
]=]

exports[ [=[.toContainAllEntries should fail when actual is not an object 1]=] ] = [=[

"expect(received).toContainAllEntries(expected)

Expected object to only contain all of the given entries:
  {{\"a\", \"foo\"}, {\"b\", \"bar\"}}
Received:
  nil"
]=]

exports[ [=[.toContainAllEntries should fail when actual is not an object 2]=] ] = [=[

"expect(received).toContainAllEntries(expected)

Expected object to only contain all of the given entries:
  {{\"a\", \"foo\"}, {\"b\", \"bar\"}}
Received:
  42"
]=]

exports[ [=[.toContainAllEntries should fail when object does not only contain all given entries 1]=] ] = [=[

"expect(received).toContainAllEntries(expected)

Expected object to only contain all of the given entries:
  {{\"a\", \"foo\"}, {\"b\", \"bar\"}}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

return exports
