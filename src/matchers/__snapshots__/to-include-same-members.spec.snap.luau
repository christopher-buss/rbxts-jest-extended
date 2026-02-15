-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toIncludeSameMembers should fail when array contents match 1]=] ] = [=[

"expect(received).never.toIncludeSameMembers(expected)

Expected list to not exactly match the members of:
  {1}
Received:
  {1}"
]=]

exports[ [=[.toIncludeSameMembers should fail when actual is not an array 1]=] ] = [=[

"expect(received).toIncludeSameMembers(expected)

Expected list to have the following members and no more:
  {1}
Received:
  4"
]=]

exports[ [=[.toIncludeSameMembers should fail when the arrays are not equal in length 1]=] ] = [=[

"expect(received).toIncludeSameMembers(expected)

Expected list to have the following members and no more:
  {1}
Received:
  {1, 2}"
]=]

return exports
