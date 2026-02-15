-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainAllKeys should fail when given object contains all keys 1]=] ] = [=[

"expect(received).never.toContainAllKeys(expected)

Expected object to not contain all keys:
  {\"b\", \"a\"}
Received:
  {\"a\", \"b\"}"
]=]

exports[ [=[.toContainAllKeys should fail when actual is not an object 1]=] ] = [=[

"expect(received).toContainAllKeys(expected)

Expected object to contain all keys:
  {\"a\", \"b\"}
Received:
  nil"
]=]

exports[ [=[.toContainAllKeys should fail when actual is not an object 2]=] ] = [=[

"expect(received).toContainAllKeys(expected)

Expected object to contain all keys:
  {\"a\", \"b\"}
Received:
  42"
]=]

exports[ [=[.toContainAllKeys should fail when given an empty object 1]=] ] = [=[

"expect(received).toContainAllKeys(expected)

Expected object to contain all keys:
  {\"a\"}
Received:
  {}"
]=]

exports[ [=[.toContainAllKeys should fail when given object does not contain all keys 1]=] ] = [=[

"expect(received).toContainAllKeys(expected)

Expected object to contain all keys:
  {\"a\"}
Received:
  {\"a\", \"b\"}"
]=]

exports[ [=[.toContainAllKeys should fail when keys match but there are additional keys 1]=] ] = [=[

"expect(received).toContainAllKeys(expected)

Expected object to contain all keys:
  {\"a\", \"c\"}
Received:
  {\"a\", \"b\"}"
]=]

return exports
