-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toIncludeAnyMembers should fail when given array contains array value 1]=] ] = [=[

"expect(received).never.toIncludeAnyMembers(expected)

Expected list to not include any of the following members:
  {{{\"hello\": \"world\"}}, 7}
Received:
  {{{\"hello\": \"world\"}}}"
]=]

exports[ [=[.never.toIncludeAnyMembers should fail when given array contains object value 1]=] ] = [=[

"expect(received).never.toIncludeAnyMembers(expected)

Expected list to not include any of the following members:
  {{\"foo\": \"bar\"}}
Received:
  {{\"foo\": \"bar\"}}"
]=]

exports[ [=[.never.toIncludeAnyMembers should fail when given object contains primitive value 1]=] ] = [=[

"expect(received).never.toIncludeAnyMembers(expected)

Expected list to not include any of the following members:
  {7, 8}
Received:
  {7}"
]=]

exports[ [=[.toIncludeAnyMembers should fail when given array does not contain any members 1]=] ] = [=[

"expect(received).toIncludeAnyMembers(expected)

Expected list to include any of the following members:
  {1, 2, 3}
Received:
  {4, 5, 6}"
]=]

exports[ [=[.toIncludeAnyMembers should fail when given object is not an array 1]=] ] = [=[

"expect(received).toIncludeAnyMembers(expected)

Expected list to include any of the following members:
  {1, 2, 3}
Received:
  7"
]=]

return exports
