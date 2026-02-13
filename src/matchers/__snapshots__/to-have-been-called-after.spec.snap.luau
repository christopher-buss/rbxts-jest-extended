-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toHaveBeenCalledAfter should fail when first mock was called after second mock 1]=] ] = [=[

"expect(received).never.toHaveBeenCalledAfter(expected)

Expected first mock to not have been called after, invocationCallOrder:
  {13}
Received second mock with invocationCallOrder:
  {12}"
]=]

exports[ [=[.toHaveBeenCalledAfter failIfNoFirstInvocation is true should fail when first mock was not called 1]=] ] = [=[

"expect(received).toHaveBeenCalledAfter(expected)

Expected first mock to have been called after, invocationCallOrder:
  {}
Received second mock with invocationCallOrder:
  {}"
]=]

exports[ [=[.toHaveBeenCalledAfter should fail when first mock was called before second mock 1]=] ] = [=[

"expect(received).toHaveBeenCalledAfter(expected)

Expected first mock to have been called after, invocationCallOrder:
  {4}
Received second mock with invocationCallOrder:
  {5}"
]=]

exports[ [=[.toHaveBeenCalledAfter should fail when first mock was not called 1]=] ] = [=[

"expect(received).toHaveBeenCalledAfter(expected)

Expected first mock to have been called after, invocationCallOrder:
  {}
Received second mock with invocationCallOrder:
  {}"
]=]

exports[ [=[.toHaveBeenCalledAfter should fail when given first value is not a mock or spy 1]=] ] = [=[

"expect(received).toHaveBeenCalledAfter(expected)

Matcher error: \"received\" must be a mock or spy function

Received has type:  function
Received has value: [Function anonymous]"
]=]

exports[ [=[.toHaveBeenCalledAfter should fail when given second value is not a mock or spy 1]=] ] = [=[

"expect(received).toHaveBeenCalledAfter(expected)

Matcher error: \"expected\" must be a mock or spy function

Expected has type:  function
Expected has value: [Function anonymous]"
]=]

exports[ [=[.toHaveBeenCalledAfter should fail when second mock was not called 1]=] ] = [=[

"expect(received).toHaveBeenCalledAfter(expected)

Expected first mock to have been called after, invocationCallOrder:
  {3}
Received second mock with invocationCallOrder:
  {}"
]=]

return exports
