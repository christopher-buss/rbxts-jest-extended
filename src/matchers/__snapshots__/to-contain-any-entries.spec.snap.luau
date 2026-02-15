-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainAnyEntries should fail when object contains at least one of the given entries 1]=] ] = [=[

"expect(received).never.toContainAnyEntries(expected)

Expected object to not contain any of the provided entries:
  {{\"a\", \"qux\"}, {\"a\", \"foo\"}}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainAnyEntries should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainAnyEntries(expected)

Expected object to contain any of the provided entries:
  {{\"a\", \"foo\"}}
Received:
  {\"foo\"}"
]=]

exports[ [=[.toContainAnyEntries should fail when actual is not an object 1]=] ] = [=[

"expect(received).toContainAnyEntries(expected)

Expected object to contain any of the provided entries:
  {{\"a\", \"qux\"}, {\"a\", \"foo\"}}
Received:
  nil"
]=]

exports[ [=[.toContainAnyEntries should fail when actual is not an object 2]=] ] = [=[

"expect(received).toContainAnyEntries(expected)

Expected object to contain any of the provided entries:
  {{\"a\", \"qux\"}, {\"a\", \"foo\"}}
Received:
  42"
]=]

exports[ [=[.toContainAnyEntries should fail when object does not contain any of the given entries 1]=] ] = [=[

"expect(received).toContainAnyEntries(expected)

Expected object to contain any of the provided entries:
  {{\"a\", \"qux\"}, {\"b\", \"foo\"}}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

return exports
