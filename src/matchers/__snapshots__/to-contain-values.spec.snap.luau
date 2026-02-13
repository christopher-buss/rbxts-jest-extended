-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainValues should fail when given object contains all values including arrays 1]=] ] = [=[

"expect(received).never.toContainValues(expected)

Expected object to not contain all values:
  {\"duck\", {{\"bar\": false, \"foo\": 0, \"hello\": \"world\"}}}
Received:
  {\"donald\": \"duck\", \"message\": {{\"bar\": false, \"foo\": 0, \"hello\": \"world\"}}}"
]=]

exports[ [=[.never.toContainValues should fail when given object contains all values including objects 1]=] ] = [=[

"expect(received).never.toContainValues(expected)

Expected object to not contain all values:
  {{\"bar\": false, \"foo\": 0, \"hello\": \"world\"}, \"duck\"}
Received:
  {\"donald\": \"duck\", \"message\": {\"bar\": false, \"foo\": 0, \"hello\": \"world\"}}"
]=]

exports[ [=[.never.toContainValues should fail when given object contains primitive values 1]=] ] = [=[

"expect(received).never.toContainValues(expected)

Expected object to not contain all values:
  {\"world\", false}
Received:
  {\"bar\": false, \"foo\": 0, \"hello\": \"world\"}"
]=]

exports[ [=[.toContainValues should fail when actual is not an object 1]=] ] = [=[

"expect(received).toContainValues(expected)

Expected object to contain all values:
  {\"world\", false}
Received:
  nil"
]=]

exports[ [=[.toContainValues should fail when actual is not an object 2]=] ] = [=[

"expect(received).toContainValues(expected)

Expected object to contain all values:
  {\"world\", false}
Received:
  42"
]=]

exports[ [=[.toContainValues should fail when given object does not contain all primitive values 1]=] ] = [=[

"expect(received).toContainValues(expected)

Expected object to contain all values:
  {\"hello\", 0, false}
Received:
  {\"bar\": false, \"foo\": 0, \"hello\": \"world\"}"
]=]

exports[ [=[.toContainValues should fail when given object does not contain all values including arrays 1]=] ] = [=[

"expect(received).toContainValues(expected)

Expected object to contain all values:
  {\"duck\", {{\"hello\": \"world\"}}}
Received:
  {\"donald\": \"duck\", \"message\": {{\"bar\": false, \"foo\": 0, \"hello\": \"world\"}}}"
]=]

exports[ [=[.toContainValues should fail when given object does not contain all values including objects 1]=] ] = [=[

"expect(received).toContainValues(expected)

Expected object to contain all values:
  {{\"hello\": \"world\"}}
Received:
  {\"donald\": \"duck\", \"message\": {\"bar\": false, \"foo\": 0, \"hello\": \"world\"}}"
]=]

return exports
