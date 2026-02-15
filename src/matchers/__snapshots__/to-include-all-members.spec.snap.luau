-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toIncludeAllMembers should fail when array values match the members of the set 1]=] ] = [=[

"expect(received).never.toIncludeAllMembers(expected)

Expected list to not have all of the following members:
  {2, 1, 3}
Received:
  {1, 2, 3}"
]=]

exports[ [=[.toIncludeAllMembers should fail when array values do not contain any of the members of the set 1]=] ] = [=[

"expect(received).toIncludeAllMembers(expected)

Expected list to have all of the following members:
  {1, 2, 3}
Received:
  {4, 5, 6}"
]=]

exports[ [=[.toIncludeAllMembers should fail when given object is not an array 1]=] ] = [=[

"expect(received).toIncludeAllMembers(expected)

Expected list to have all of the following members:
  {1, 2, 3}
Received:
  2"
]=]

return exports
