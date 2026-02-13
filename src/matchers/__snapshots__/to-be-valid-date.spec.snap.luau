-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toBeValidDate should fail when given a valid DateTime 1]=] ] = [=[

"expect(received).never.toBeValidDate()

Expected value to not be a valid date received:
  2018-01-01T13:00:00.000Z"
]=]

exports[ [=[.toBeValidDate should fail when not given a DateTime 1]=] ] = [=[

"expect(received).toBeValidDate()

Expected value to be a valid date received:
  1"
]=]

return exports
