-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toInclude should fail when string includes the expected substring 1]=] ] = [=[

"expect(received).never.toInclude(expected)

Expected string to not include:
  \"llo\"
Received:
  \"hello world\""
]=]

exports[ [=[.toInclude should fail when given a non-string value 1]=] ] = [=[

"expect(received).toInclude(expected)

Expected string to include:
  \"123\"
Received:
  123"
]=]

exports[ [=[.toInclude should fail when string does not include the expected substring 1]=] ] = [=[

"expect(received).toInclude(expected)

Expected string to include:
  \"foo\"
Received:
  \"hello world\""
]=]

return exports
