-- test-profession.mjs 呼叫：載入真的 Data.lua、Recipes.lua 和 Core.lua 裡的計算函式，照 stdin 的情境算，一行一個結果
-- 用法：lua5.1 tools/test-profession.lua <repo 根目錄> <情境檔>
local root, jobs = arg[1], arg[2]
local function read(p) local f = assert(io.open(p, "rb")); local s = f:read("*a"); f:close(); return (s:gsub("\r\n", "\n")) end
for _, n in ipairs({ "Data", "Recipes" }) do assert(loadstring(read(root .. "/addon/ShengProfession/" .. n .. ".lua"), n))() end
local D, core = ProfLevel_Data, read(root .. "/addon/ShengProfession/Core.lua")
local mode
local function price(id) return D.vendor[id] or (mode == "ah" and id % 977 + 3) or nil end -- 和 mjs 的假拍賣價一樣
local function cut(from, to)
  local a = assert(core:find(from, 1, true), from)
  return core:sub(a, assert(core:find(to, a, true), to) - 1)
end
local function load(code, name, ...) return assert(loadstring(code, name))(...) end
local calcRoute, payback = load("local D, price, have = ...\n" .. cut("local function calcRoute", "local function pickRoute") .. "\nreturn calcRoute, payback", "calc",
  D, price, function() return 0 end)

local function num(x) return string.format("%.6f", x) end
for line in io.lines(jobs) do
  local prof, vi, S, T, m = line:match("^(%S+) (%d+) (%d+) (%d+) (%S+)")
  mode = m
  local route = D.variants[prof][tonumber(vi)]
  local r = calcRoute(route, tonumber(S), tonumber(T))
  local list = {}
  for _, it in ipairs(r.list) do list[#list + 1] = it.kind .. ":" .. it.id .. ":" .. it.qty end
  table.sort(list)
  local back, steps = payback(route, r)
  local sum = 0
  for _, v in pairs(steps) do sum = sum + v end
  print(table.concat({ "R", table.concat(list, ","), table.concat(r.stepCrafts, ","), table.concat(r.extraCrafts, ","), num(r.total), num(back), num(sum) }, "|"))
end

-- 「自己做比較便宜」用的配方表
local recipes = load("local D = ...\n" .. cut("local SMELT", "-- 只拆你做得出來的") .. "\nreturn recipes", "recipes", D)()
for id, rec in pairs(recipes) do
  local mats = {}
  for _, x in ipairs(rec.mats) do mats[#mats + 1] = x[1] .. "x" .. num(x[2]) end
  table.sort(mats)
  print(table.concat({ "C", rec.prof, id, rec.yield, tostring(rec.avg), table.concat(mats, ",") }, "|"))
end

-- 佇列：做 10 次重磅青銅炸彈（每次 2–4 個），再做 2 個各要 20 顆的東西
mode = "ah"
ShengProfessionDB = { recipes = {} }
local db = { recipes = {}, decompose = false, queue = { { prof = "engineering", id = 3950, out = 4380, count = 10 }, { prof = "engineering", id = 1317959, out = 285276, count = 2 } } }
local queueRec, queueNeeds = load("local db, price, have, NS, L, bagCount = ...\n" .. cut("local FULL, FULL_BY_OUT", "-- 專業視窗開著時") .. "\nreturn queueRec, queueNeeds", "queue",
  db, price, function() return 0 end, {}, {}, function() return 0 end)
local rec = queueRec(db.queue[1])
for _, it in ipairs(queueNeeds({}).list) do if it.id == 4380 then print(table.concat({ "Q", rec.qmin, rec.qmax, it.buy }, "|")) end end
