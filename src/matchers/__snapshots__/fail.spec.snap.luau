-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.fail should fail with message 1]=] ] = [=[
"This shouldn't fail!"]=]

exports[ [=[.fail should fail without message 1]=] ] = [=[

"expect(received).fail()

fails by .fail() assertion"
]=]

return exports
