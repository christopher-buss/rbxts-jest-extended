-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainKey should fail when given object contains key 1]=] ] = [=[

"expect(received).never.toContainKey(expected)

Expected object to not contain key:
  \"hello\"
Received:
  {\"hello\": \"world\"}"
]=]

exports[ [=[.toContainKey should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainKey(expected)

Expected object to contain key:
  \"hello\"
Received:
  {\"hello\"}"
]=]

exports[ [=[.toContainKey should fail when actual is not an object 1]=] ] = [=[

"expect(received).toContainKey(expected)

Expected object to contain key:
  \"hello\"
Received:
  nil"
]=]

exports[ [=[.toContainKey should fail when actual is not an object 2]=] ] = [=[

"expect(received).toContainKey(expected)

Expected object to contain key:
  \"hello\"
Received:
  42"
]=]

exports[ [=[.toContainKey should fail when given object does not contain key 1]=] ] = [=[

"expect(received).toContainKey(expected)

Expected object to contain key:
  \"missing\"
Received:
  {\"hello\": \"world\"}"
]=]

return exports
