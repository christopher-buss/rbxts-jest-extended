-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toChangeBy should fail when value changes by the expected amount 1]=] ] = [=[

"expect(received).never.toChangeBy()

Expected value to not change by 1, received:
  1"
]=]

exports[ [=[.toChangeBy should fail when value does not change by the expected amount 1]=] ] = [=[

"expect(received).toChangeBy()

Expected value to change by 1, received:
  0"
]=]

return exports
