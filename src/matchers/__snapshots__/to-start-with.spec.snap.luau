-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toStartWith should fail when string starts with the expected prefix 1]=] ] = [=[

"expect(received).never.toStartWith(expected)

Expected string to not start with:
  \"hello\"
Received:
  \"hello world\""
]=]

exports[ [=[.toStartWith should fail when given a non-string value 1]=] ] = [=[

"expect(received).toStartWith(expected)

Expected string to start with:
  \"123\"
Received:
  123"
]=]

exports[ [=[.toStartWith should fail when string does not start with the expected prefix 1]=] ] = [=[

"expect(received).toStartWith(expected)

Expected string to start with:
  \"world\"
Received:
  \"hello world\""
]=]

return exports
