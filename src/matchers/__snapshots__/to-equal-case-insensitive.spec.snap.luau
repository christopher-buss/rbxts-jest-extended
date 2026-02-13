-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toEqualCaseInsensitive should fail when strings match ignoring case 1]=] ] = [=[

"expect(received).never.toEqualCaseInsensitive(expected)

Expected values to not be equal while ignoring case (using ===):
  \"aaaa\"
Received:
  \"aaaa\""
]=]

exports[ [=[.toEqualCaseInsensitive should fail when strings do not match ignoring case 1]=] ] = [=[

"expect(received).toEqualCaseInsensitive(expected)

Expected values to be equal while ignoring case (using ===):
  \"bbbb\"
Received:
  \"aaaa\""
]=]

return exports
