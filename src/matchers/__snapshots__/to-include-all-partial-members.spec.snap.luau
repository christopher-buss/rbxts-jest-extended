-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toIncludeAllPartialMembers should fail when array values match the members of the set 1]=] ] = [=[

"expect(received).never.toIncludeAllPartialMembers(expected)

Expected list to not have all of the following partial members:
  {{\"foo\": \"bar\"}}
Received:
  {{\"hello\": \"world\"}, {\"baz\": \"qux\", \"foo\": \"bar\"}}"
]=]

exports[ [=[.toIncludeAllPartialMembers should fail when array values do not contain any of the members of the set 1]=] ] = [=[

"expect(received).toIncludeAllPartialMembers(expected)

Expected list to have all of the following partial members:
  {{\"foo\": \"qux\"}}
Received:
  {{\"hello\": \"world\"}, {\"baz\": \"qux\", \"foo\": \"bar\"}}"
]=]

exports[ [=[.toIncludeAllPartialMembers should fail when expected object is not an array 1]=] ] = [=[

"expect(received).toIncludeAllPartialMembers(expected)

Expected list to have all of the following partial members:
  1
Received:
  {{\"hello\": \"world\"}, {\"baz\": \"qux\", \"foo\": \"bar\"}}"
]=]

exports[ [=[.toIncludeAllPartialMembers should fail when given object is not an array 1]=] ] = [=[

"expect(received).toIncludeAllPartialMembers(expected)

Expected list to have all of the following partial members:
  {{\"foo\": \"bar\"}}
Received:
  1"
]=]

return exports
