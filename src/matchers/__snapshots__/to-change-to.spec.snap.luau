-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toChangeTo should fail when value changes to the expected value 1]=] ] = [=[

"expect(received).never.toChangeTo()

Expected value to not change to 1, received:
  1"
]=]

exports[ [=[.toChangeTo should fail when expecting a value to change to its original state 1]=] ] = [=[

"expect(received).toChangeTo()

Cannot expect a value to change to its original state, received:
  42"
]=]

exports[ [=[.toChangeTo should fail when value does not change to the expected value 1]=] ] = [=[

"expect(received).toChangeTo()

Expected value to change to 1, received:
  0"
]=]

return exports
