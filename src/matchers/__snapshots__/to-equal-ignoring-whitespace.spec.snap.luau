-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toEqualIgnoringWhitespace should fail when strings match ignoring white-space 1]=] ] = [=[

"expect(received).never.toEqualIgnoringWhitespace(expected)

Expected values to not be equal while ignoring white-space (using ===):
Expected: not  \".class  {  cssRule:  value;  }\"
"
]=]

exports[ [=[.toEqualIgnoringWhitespace should fail when strings are not equal ignoring white-space 1]=] ] = [=[

"expect(received).toEqualIgnoringWhitespace(expected)

Expected values to be equal while ignoring white-space (using ===):
Expected:
  \"#id { cssRule: value; }\"

Received:
  \".class { cssRule: value; }\""
]=]

return exports
