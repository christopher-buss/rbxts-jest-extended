-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toHaveBeenCalledExactlyOnceWith should fail when mock was invoked exactly once with expected value 1]=] ] = [=[

"expect(received).never.toHaveBeenCalledExactlyOnceWith()

Expected mock to be invoked some number of times other than once or once with arguments other than {\"hello\"}, but was invoked 1 times with {\"hello\"}"
]=]

exports[ [=[.toHaveBeenCalledExactlyOnceWith should fail when called with wrong arguments 1]=] ] = [=[

"expect(received).toHaveBeenCalledExactlyOnceWith(expected)

Expected mock function to have been called exactly once with {\"hello\"}, but it was called with {\"not hello\"}"
]=]

exports[ [=[.toHaveBeenCalledExactlyOnceWith should fail when given value is not a mock or spy 1]=] ] = [=[

"expect(received).toHaveBeenCalledExactlyOnceWith()

Matcher error: \"received\" must be a mock or spy function

Received has type:  function
Received has value: [Function anonymous]"
]=]

exports[ [=[.toHaveBeenCalledExactlyOnceWith should fail when mock was invoked more than once 1]=] ] = [=[

"expect(received).toHaveBeenCalledExactlyOnceWith(expected)

Expected mock function to have been called exactly once, but it was called 3 times"
]=]

exports[ [=[.toHaveBeenCalledExactlyOnceWith should fail when mock was never invoked 1]=] ] = [=[

"expect(received).toHaveBeenCalledExactlyOnceWith(expected)

Expected mock function to have been called exactly once, but it was called 0 times"
]=]

return exports
