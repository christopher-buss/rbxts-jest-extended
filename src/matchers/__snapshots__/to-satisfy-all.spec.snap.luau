-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toSatisfyAll should fail when all values satisfy predicate 1]=] ] = [=[

"expect(received).never.toSatisfyAll(expected)

Expected array to not satisfy predicate for all values:
  [Function anonymous]
Received:
  {1, 3, 5, 7}"
]=]

exports[ [=[.toSatisfyAll should fail when any value does not satisfy the predicate 1]=] ] = [=[

"expect(received).toSatisfyAll(expected)

Expected array to satisfy predicate for all values:
  [Function anonymous]
Received:
  {1, 3, 4, 5}"
]=]

return exports
