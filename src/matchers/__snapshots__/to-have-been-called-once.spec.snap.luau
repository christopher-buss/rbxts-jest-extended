-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toHaveBeenCalledOnce should fail when mock was invoked exactly once 1]=] ] = [=[

"expect(received).never.toHaveBeenCalledOnce(expected)

Expected mock function to have been called any amount of times but one, but it was called exactly once."
]=]

exports[ [=[.toHaveBeenCalledOnce should fail when given value is not a mock or spy 1]=] ] = [=[

"expect(received).toHaveBeenCalledOnce(expected)

Matcher error: \"received\" must be a mock or spy function

Received has type:  function
Received has value: [Function anonymous]"
]=]

exports[ [=[.toHaveBeenCalledOnce should fail when mock was invoked more than once 1]=] ] = [=[

"expect(received).toHaveBeenCalledOnce(expected)

Expected mock function to have been called exactly once, but it was called:
  3 times"
]=]

exports[ [=[.toHaveBeenCalledOnce should fail when mock was never invoked 1]=] ] = [=[

"expect(received).toHaveBeenCalledOnce(expected)

Expected mock function to have been called exactly once, but it was called:
  0 times"
]=]

return exports
