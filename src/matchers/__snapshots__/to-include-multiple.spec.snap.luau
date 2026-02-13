-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toIncludeMultiple should fail when string includes all substrings 1]=] ] = [=[

"expect(received).never.toIncludeMultiple(expected)

Expected string to not contain all substrings:
  {\"hello\", \"world\"}
Received:
  \"hello world\""
]=]

exports[ [=[.toIncludeMultiple should fail when string does not include all substrings 1]=] ] = [=[

"expect(received).toIncludeMultiple(expected)

Expected string to contain all substrings:
  {\"hello\", \"world\", \"bob\"}
Received:
  \"hello world\""
]=]

return exports
