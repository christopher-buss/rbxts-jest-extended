-- Jest setup file to reset roblox-ts runtime between test runs

for key in _G do
	-- Clear registered modules to reset the roblox-ts runtime
	if typeof(key) == "Instance" and key:IsA("ModuleScript") then
		_G[key] = nil
	end
end

-- chalk-lua turns on color on a Roblox server outside Studio (Open Cloud).
-- Snapshots store plain text, so turn color off. chalk-lua reads this flag
-- when each test file loads it.
_G.NOCOLOR = true

return false
