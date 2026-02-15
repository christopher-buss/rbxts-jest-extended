-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toBeDate should fail when given a DateTime 1]=] ] = [=[

"expect(received).never.toBeDate()

Expected value to not be a date received:
  2018-01-01T13:00:00.000Z"
]=]

exports[ [=[.toBeDate should fail when not given a DateTime 1]=] ] = [=[

"expect(received).toBeDate()

Expected value to be a date received:
  false"
]=]

return exports
