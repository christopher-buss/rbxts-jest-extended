-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainAnyKeys should fail when object contains one or more keys 1]=] ] = [=[

"expect(received).never.toContainAnyKeys(expected)

Expected object to not contain any of the following keys:
  {\"name\", \"age\"}
Received:
  {\"age\": 37, \"name\": \"Steve the Pirate\"}"
]=]

exports[ [=[.toContainAnyKeys should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainAnyKeys(expected)

Expected object to contain any of the following keys:
  {\"name\"}
Received:
  {\"name\"}"
]=]

exports[ [=[.toContainAnyKeys should fail when object does not contain any keys 1]=] ] = [=[

"expect(received).toContainAnyKeys(expected)

Expected object to contain any of the following keys:
  {\"occupation\"}
Received:
  {\"age\": 37, \"name\": \"Steve the Pirate\"}"
]=]

return exports
