-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainEntries should fail when object contains all given entries 1]=] ] = [=[

"expect(received).never.toContainEntries(expected)

Expected object to not contain all of the given entries:
  {{\"b\", \"bar\"}, {\"c\", \"baz\"}}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainEntries should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainEntries(expected)

Expected object to contain all of the given entries:
  {{\"a\", \"foo\"}, {\"b\", \"bar\"}}
Received:
  {\"foo\", \"bar\"}"
]=]

exports[ [=[.toContainEntries should fail when object does not contain all given entries 1]=] ] = [=[

"expect(received).toContainEntries(expected)

Expected object to contain all of the given entries:
  {{\"b\", \"foo\"}, {\"a\", \"foo\"}}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

return exports
