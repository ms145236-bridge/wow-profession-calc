-- lua5.1 tools/test-wild-growth.lua, from repository root
local f=assert(io.open("addon/ShengHealing/Core.lua","rb"))
local src=f:read("*a"):gsub("\r\n","\n")
f:close()
local model=assert(src:match("(local GA = {.-function GA%.wildGrowthWeights.-\nend)"))
local ga=assert(loadstring(model .. "\nreturn GA"))()
-- WoWSims EV-0274, H=351, Gift of Nature and Genesis 5/5, non-critical rank 3.
local bonus=351*.462*1.21
local total=679*1.21+bonus
local w=ga.wildGrowthWeights(3,total,bonus)
local sum=0
for k=1,7 do
  local expected=(97+.066*351)*1.21+(4-k)*97*1.21/7
  assert(math.abs(w[k]*total-expected)<1e-6)
  sum=sum+w[k]
end
assert(math.abs(sum-1)<1e-8)
for rank=1,2 do assert(ga.wildGrowthWeights(rank,total,bonus)==ga.WG_W) end
print("Wild Growth rank 3: 7 ticks, total and bonus verified")
