-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toBeBeforeOrEqualTo should fail when given an earlier date 1]=] ] = [=[

"expect(received).never.toBeBeforeOrEqualTo()

Expected date to not be before or equal to 2021-03-03T22:46:40.000Z but received:
  2018-01-01T13:00:00.000Z"
]=]

exports[ [=[.never.toBeBeforeOrEqualTo should fail when given the same date 1]=] ] = [=[

"expect(received).never.toBeBeforeOrEqualTo()

Expected date to not be before or equal to 2018-01-01T13:00:00.000Z but received:
  2018-01-01T13:00:00.000Z"
]=]

exports[ [=[.toBeBeforeOrEqualTo should fail when given a later date 1]=] ] = [=[

"expect(received).toBeBeforeOrEqualTo()

Expected date to be before or equal to 2018-01-01T13:00:00.000Z but received:
  2021-03-03T22:46:40.000Z"
]=]

return exports
