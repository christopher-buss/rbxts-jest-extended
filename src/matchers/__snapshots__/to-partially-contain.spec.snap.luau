-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toPartiallyContain should fail when array contains an object with all properties of the expected object 1]=] ] = [=[

"expect(received).never.toPartiallyContain(expected)

Expected array not to partially contain:
  {\"baz\": \"qux\", \"foo\": \"bar\"}
Received:
  {{\"bax\": \"zax\", \"baz\": \"qux\", \"foo\": \"bar\"}}"
]=]

return exports
