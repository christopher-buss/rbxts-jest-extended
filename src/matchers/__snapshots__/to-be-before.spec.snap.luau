-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toBeBefore should fail when given an earlier date 1]=] ] = [=[

"expect(received).never.toBeBefore()

Expected date to not be before 2021-03-03T22:46:40.000Z but received:
  2018-01-01T13:00:00.000Z"
]=]

exports[ [=[.toBeBefore should fail when given a later date 1]=] ] = [=[

"expect(received).toBeBefore()

Expected date to be before 2018-01-01T13:00:00.000Z but received:
  2021-03-03T22:46:40.000Z"
]=]

exports[ [=[.toBeBefore should fail when given the same date 1]=] ] = [=[

"expect(received).toBeBefore()

Expected date to be before 2018-01-01T13:00:00.000Z but received:
  2018-01-01T13:00:00.000Z"
]=]

return exports
