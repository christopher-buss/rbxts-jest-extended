-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toIncludeRepeated should fail when string includes substring the exact count 1]=] ] = [=[

"expect(received).never.toIncludeRepeated(expected)

Expected string to not include repeated 3 times:
  \"l\"
Received:
  \"hello world\""
]=]

exports[ [=[.never.toIncludeRepeated should fail when string includes substring the given times 1]=] ] = [=[

"expect(received).never.toIncludeRepeated(expected)

Expected string to not include repeated 1 times:
  \"ell\"
Received:
  \"hello world\""
]=]

exports[ [=[.toIncludeRepeated should fail when string does not include substring 1]=] ] = [=[

"expect(received).toIncludeRepeated(expected)

Expected string to include repeated 1 times:
  \"bob\"
Received:
  \"hello world\""
]=]

exports[ [=[.toIncludeRepeated should fail when substring count does not match 1]=] ] = [=[

"expect(received).toIncludeRepeated(expected)

Expected string to include repeated 2 times:
  \"world\"
Received:
  \"hello world\""
]=]

return exports
