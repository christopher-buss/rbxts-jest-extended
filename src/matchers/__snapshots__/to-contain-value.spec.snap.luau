-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainValue should fail when given object contains array value 1]=] ] = [=[

"expect(received).never.toContainValue(expected)

Expected object to not contain value:
  {{\"hello\": \"world\"}}
Received:
  {\"message\": {{\"hello\": \"world\"}}}"
]=]

exports[ [=[.never.toContainValue should fail when given object contains object value 1]=] ] = [=[

"expect(received).never.toContainValue(expected)

Expected object to not contain value:
  {\"hello\": \"world\"}
Received:
  {\"message\": {\"hello\": \"world\"}}"
]=]

exports[ [=[.never.toContainValue should fail when given object contains primitive value 1]=] ] = [=[

"expect(received).never.toContainValue(expected)

Expected object to not contain value:
  \"world\"
Received:
  {\"hello\": \"world\"}"
]=]

exports[ [=[.toContainValue should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainValue(expected)

Expected object to contain value:
  \"world\"
Received:
  {\"world\"}"
]=]

exports[ [=[.toContainValue should fail when actual is not an object 1]=] ] = [=[

"expect(received).toContainValue(expected)

Expected object to contain value:
  \"world\"
Received:
  nil"
]=]

exports[ [=[.toContainValue should fail when actual is not an object 2]=] ] = [=[

"expect(received).toContainValue(expected)

Expected object to contain value:
  \"world\"
Received:
  42"
]=]

exports[ [=[.toContainValue should fail when given object does not contain array value 1]=] ] = [=[

"expect(received).toContainValue(expected)

Expected object to contain value:
  {{\"world\": \"hello\"}}
Received:
  {\"message\": {{\"hello\": \"world\"}}}"
]=]

exports[ [=[.toContainValue should fail when given object does not contain object value 1]=] ] = [=[

"expect(received).toContainValue(expected)

Expected object to contain value:
  {\"world\": \"hello\"}
Received:
  {\"message\": {\"hello\": \"world\"}}"
]=]

exports[ [=[.toContainValue should fail when given object does not contain primitive value 1]=] ] = [=[

"expect(received).toContainValue(expected)

Expected object to contain value:
  \"hello\"
Received:
  {\"hello\": \"world\"}"
]=]

return exports
