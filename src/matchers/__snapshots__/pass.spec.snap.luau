-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.pass should fail with message 1]=] ] = [=[
"This should never pass!"]=]

exports[ [=[.never.pass should fail without message 1]=] ] = [=[

"expect(received).pass()

passes by .pass() assertion"
]=]

return exports
