--[=[
	Entry for the standalone Luau bundle. Returns the matchers for
	`expect.extend` and exports their types:

		local JestExtended = require(path.to.JestExtended)
		expect.extend(JestExtended)
		local expect = JestGlobals.expect :: JestGlobals.ExpectExtended<JestExtended.Matchers>
]=]
local Types = require(script.types)

export type Matchers = Types.Matchers

return require(script.Parent.dist)
