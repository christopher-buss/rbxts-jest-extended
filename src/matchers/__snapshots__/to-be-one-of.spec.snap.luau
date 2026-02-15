-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toBeOneOf should fail when value is in given array 1]=] ] = [=[

"expect(received).never.toBeOneOf(expected)

Expected value to not be in list:
  {1, 2, 3}
Received:
  1"
]=]

exports[ [=[.toBeOneOf should fail when value is not in given array 1]=] ] = [=[

"expect(received).toBeOneOf(expected)

Expected value to be in list:
  {1, 2, 3}
Received:
  4"
]=]

return exports
