-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toSatisfy should fail when given a function that returns true 1]=] ] = [=[

"expect(received).never.toSatisfy()

Expected value to not satisfy:
  [Function anonymous]
Received:
  true"
]=]

exports[ [=[.toSatisfy should fail when given a function that returns false 1]=] ] = [=[

"expect(received).toSatisfy()

Expected value to satisfy:
  [Function anonymous]
Received:
  3"
]=]

return exports
