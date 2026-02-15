-- Jest Roblox Snapshot v1, http://roblox.github.io/jest-roblox-internal/snapshot-testing
local exports = {}
exports[ [=[.never.toBeSymbol should fail when given a symbol 1]=] ] = [=[

"expect(received).never.toBeSymbol()

Expected value to not be a symbol, received:
  Symbol()"
]=]

exports[ [=[.toBeSymbol should fail when not given a symbol 1]=] ] = [=[

"expect(received).toBeSymbol()

Expected to receive a symbol, received:
  false"
]=]

return exports
