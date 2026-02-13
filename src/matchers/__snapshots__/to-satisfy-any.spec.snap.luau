-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toSatisfyAny should fail when any value satisfies predicate 1]=] ] = [=[

"expect(received).never.toSatisfyAny(expected)

Expected array to not satisfy predicate for any value:
  [Function anonymous]
Received:
  {2, 3, 6, 8}"
]=]

exports[ [=[.toSatisfyAny should fail when no value satisfies the predicate 1]=] ] = [=[

"expect(received).toSatisfyAny(expected)

Expected array to satisfy predicate for any values:
  [Function anonymous]
Received:
  {2, 4, 6, 8}"
]=]

return exports
