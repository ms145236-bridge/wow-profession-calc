-- 從專案根目錄執行 lua5.1 tools/test-gather-lotus.lua，測試實際路線清單的滑鼠提示。
local root = "addon/ShengProfession/"
local f = assert(io.open(root .. "RouteMap.lua", "rb"))
local src = f:read("*a")
f:close()
local tip = assert(src:match("(local function rangeText.-)local function build"))
local lines, n = {}, 0
local function noop() end
GameTooltip = { SetOwner = noop, AddDoubleLine = noop, Show = noop,
  AddLine = function(_, s) lines[#lines+1] = s end }
for _, lang in ipairs({"zhTW","zhCN","enUS","deDE","frFR","esES","esMX","ptBR","ruRU","koKR"}) do
  GetLocale = function() return lang end
  local ns = {}
  local function load(name) assert(loadfile(root .. name .. ".lua"))("ShengProfession", ns) end
  load("Locales/Locale")
  if lang ~= "zhTW" then load("Locales/" .. lang) end
  ns.applyLang()
  load("Routes")
  local rowTip = assert(loadstring("local NS = ...; local loc, L = NS.loc, NS.L\n" .. tip .. "\nreturn rowTip"))(ns)
  for _, version in ipairs({"1.60.1", "1.15.8"}) do
    GetBuildInfo = function() return version end
    for _, routes in ipairs({ns.ROUTES, ns.ROUTES_A}) do
      local count = 0
      for _, r in ipairs(routes) do
        local eligible = false
        for _, herb in ipairs({"格羅姆高之血","黃金蔘","夢葉草","山鼠草","瘟疫花","冰蓋草","黑蓮花"}) do
          if r.yields:find(herb, 1, true) then eligible = true end
        end
        lines = {}
        rowTip({r = r})
        if eligible and version == "1.60.1" then
          assert(#lines == 5 and lines[3]:find("%%"), r.id)
          if lang ~= "zhTW" then assert(ns.locales[lang][src:match('L%["(採集上列.-)"%]')] == lines[3], lang) end
          count = count + 1
        else assert(#lines == 4, r.id) end
        n = n + 1
      end
      assert(count == (version == "1.60.1" and 10 or 0))
    end
  end
end
print("Gather tooltips OK", n)
