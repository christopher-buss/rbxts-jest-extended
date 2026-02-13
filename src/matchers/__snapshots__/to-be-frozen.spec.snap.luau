-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toBeFrozen should fail when given frozen object 1]=] ] = [=[

"expect(received).never.toBeFrozen()

Expected object to not be frozen"
]=]

exports[ [=[.toBeFrozen should fail when given a non-frozen object 1]=] ] = [=[

"expect(received).toBeFrozen()

Expected object to be frozen"
]=]

return exports
