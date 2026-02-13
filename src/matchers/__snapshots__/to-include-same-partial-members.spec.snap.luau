-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toIncludeSamePartialMembers should fail when array values match the members of the set 1]=] ] = [=[

"expect(received).never.toIncludeSamePartialMembers(expected)

Expected list to not exactly match the partial members of:
  {{\"hello\": \"world\"}, {\"foo\": \"bar\"}}
Received:
  {{\"hello\": \"world\"}, {\"baz\": \"qux\", \"foo\": \"bar\"}}"
]=]

exports[ [=[.toIncludeSamePartialMembers should fail when array values contain only some members of the set 1]=] ] = [=[

"expect(received).toIncludeSamePartialMembers(expected)

Expected list to have the following partial members and no more:
  {{\"hello\": \"world\"}}
Received:
  {{\"hello\": \"world\"}, {\"baz\": \"qux\", \"foo\": \"bar\"}}"
]=]

exports[ [=[.toIncludeSamePartialMembers should fail when array values do not contain any of the members of the set 1]=] ] = [=[

"expect(received).toIncludeSamePartialMembers(expected)

Expected list to have the following partial members and no more:
  {{\"foo\": \"qux\"}}
Received:
  {{\"hello\": \"world\"}, {\"baz\": \"qux\", \"foo\": \"bar\"}}"
]=]

exports[ [=[.toIncludeSamePartialMembers should fail when expected object is not an array 1]=] ] = [=[

"expect(received).toIncludeSamePartialMembers(expected)

Expected list to have the following partial members and no more:
  1
Received:
  {{\"hello\": \"world\"}}"
]=]

exports[ [=[.toIncludeSamePartialMembers should fail when given object is not an array 1]=] ] = [=[

"expect(received).toIncludeSamePartialMembers(expected)

Expected list to have the following partial members and no more:
  {{\"foo\": \"bar\"}}
Received:
  1"
]=]

return exports
