-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toEndWith should fail when string ends with the expected suffix 1]=] ] = [=[

"expect(received).never.toEndWith(expected)

Expected string to not end with:
  \"world\"
Received:
  \"hello world\""
]=]

exports[ [=[.toEndWith should fail when given a non-string value 1]=] ] = [=[

"expect(received).toEndWith(expected)

Expected string to end with:
  \"123\"
Received:
  123"
]=]

exports[ [=[.toEndWith should fail when string does not end with the expected suffix 1]=] ] = [=[

"expect(received).toEndWith(expected)

Expected string to end with:
  \"hello\"
Received:
  \"hello world\""
]=]

return exports
