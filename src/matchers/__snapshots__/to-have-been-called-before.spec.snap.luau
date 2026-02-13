-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toHaveBeenCalledBefore should fail when first mock was called before second mock 1]=] ] = [=[

"expect(received).never.toHaveBeenCalledBefore(expected)

Expected first mock to not have been called before, invocationCallOrder:
  {14}
Received second mock with invocationCallOrder:
  {15}"
]=]

exports[ [=[.toHaveBeenCalledBefore failIfNoSecondInvocation is true should fail when first mock called but second not called 1]=] ] = [=[

"expect(received).toHaveBeenCalledBefore(expected)

Expected first mock to have been called before, invocationCallOrder:
  {11}
Received second mock with invocationCallOrder:
  {}"
]=]

exports[ [=[.toHaveBeenCalledBefore should fail when first mock was called after second mock 1]=] ] = [=[

"expect(received).toHaveBeenCalledBefore(expected)

Expected first mock to have been called before, invocationCallOrder:
  {5}
Received second mock with invocationCallOrder:
  {4}"
]=]

exports[ [=[.toHaveBeenCalledBefore should fail when first mock was called but second was not 1]=] ] = [=[

"expect(received).toHaveBeenCalledBefore(expected)

Expected first mock to have been called before, invocationCallOrder:
  {3}
Received second mock with invocationCallOrder:
  {}"
]=]

exports[ [=[.toHaveBeenCalledBefore should fail when first mock was not called 1]=] ] = [=[

"expect(received).toHaveBeenCalledBefore(expected)

Expected first mock to have been called before, invocationCallOrder:
  {}
Received second mock with invocationCallOrder:
  {}"
]=]

exports[ [=[.toHaveBeenCalledBefore should fail when given first value is not a mock or spy 1]=] ] = [=[

"expect(received).toHaveBeenCalledBefore(expected)

Matcher error: \"received\" must be a mock or spy function

Received has type:  function
Received has value: [Function anonymous]"
]=]

exports[ [=[.toHaveBeenCalledBefore should fail when given second value is not a mock or spy 1]=] ] = [=[

"expect(received).toHaveBeenCalledBefore(expected)

Matcher error: \"expected\" must be a mock or spy function

Expected has type:  function
Expected has value: [Function anonymous]"
]=]

return exports
