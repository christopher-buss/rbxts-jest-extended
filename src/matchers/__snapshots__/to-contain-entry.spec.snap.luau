-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainEntry should fail when object contains given entry 1]=] ] = [=[

"expect(received).never.toContainEntry(expected)

Expected object to not contain entry:
  {\"b\", \"bar\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainEntry should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainEntry(expected)

Expected object to contain entry:
  {\"a\", \"foo\"}
Received:
  {\"foo\"}"
]=]

exports[ [=[.toContainEntry should fail when object does not contain given entry 1]=] ] = [=[

"expect(received).toContainEntry(expected)

Expected object to contain entry:
  {\"b\", \"foo\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

return exports
