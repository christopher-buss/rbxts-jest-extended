-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainKeys should fail when object contains all keys 1]=] ] = [=[

"expect(received).never.toContainKeys(expected)

Expected object to not contain all keys:
  {\"a\", \"b\", \"c\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainKeys should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainKeys(expected)

Expected object to contain all keys:
  {\"foo\", \"bar\"}
Received:
  {\"foo\", \"bar\"}"
]=]

exports[ [=[.toContainKeys should fail when object does not contain all keys 1]=] ] = [=[

"expect(received).toContainKeys(expected)

Expected object to contain all keys:
  {\"a\", \"d\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

return exports
