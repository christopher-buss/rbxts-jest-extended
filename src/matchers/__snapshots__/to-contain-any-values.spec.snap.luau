-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toContainAnyValues should fail when given object contains value 1]=] ] = [=[

"expect(received).never.toContainAnyValues(expected)

Expected object to not contain any of the following values:
  {\"baz\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.never.toContainAnyValues should fail when given object contains value 2]=] ] = [=[

"expect(received).never.toContainAnyValues(expected)

Expected object to not contain any of the following values:
  {\"foo\", \"bar\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainAnyValues should fail when actual is an array 1]=] ] = [=[

"expect(received).toContainAnyValues(expected)

Expected object to contain any of the following values:
  {\"foo\"}
Received:
  {\"foo\"}"
]=]

exports[ [=[.toContainAnyValues should fail when actual is not an object 1]=] ] = [=[

"expect(received).toContainAnyValues(expected)

Expected object to contain any of the following values:
  {\"foo\"}
Received:
  nil"
]=]

exports[ [=[.toContainAnyValues should fail when actual is not an object 2]=] ] = [=[

"expect(received).toContainAnyValues(expected)

Expected object to contain any of the following values:
  {\"foo\"}
Received:
  42"
]=]

exports[ [=[.toContainAnyValues should fail when given object does not contain any values 1]=] ] = [=[

"expect(received).toContainAnyValues(expected)

Expected object to contain any of the following values:
  {\"fax\", \"rom\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainAnyValues should fail when given object does not contain any values 2]=] ] = [=[

"expect(received).toContainAnyValues(expected)

Expected object to contain any of the following values:
  {\"dae\", \"mur\", \"zoe\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

exports[ [=[.toContainAnyValues should fail when given object does not contain single value 1]=] ] = [=[

"expect(received).toContainAnyValues(expected)

Expected object to contain any of the following values:
  {\"fax\"}
Received:
  {\"a\": \"foo\", \"b\": \"bar\", \"c\": \"baz\"}"
]=]

return exports
