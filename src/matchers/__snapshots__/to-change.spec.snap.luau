-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toChange should fail when value changes 1]=] ] = [=[

"expect(received).never.toChange()

Expected value to not change, received:
  1"
]=]

exports[ [=[.toChange should fail when value does not change 1]=] ] = [=[

"expect(received).toChange()

Expected value to change, received:
  0"
]=]

return exports
