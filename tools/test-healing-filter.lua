-- Run with Lua 5.1 from the repository root. Exercise the real saved defaults and row selection.
local path="addon/ShengHealing/"
local f=assert(io.open(path.."Core.lua","rb"))
local source=f:read("*a")
f:close()
SlashCmdList={}
function CreateFrame() return {SetScript=function() end, RegisterEvent=function() end} end
function GetLocale() return "zhTW" end
dofile(path.."Data.lua")
local locales={"zhTW","zhCN","enUS","deDE","esES","esMX","frFR","koKR","ptBR","ruRU"}
for _,locale in ipairs(locales) do dofile(path.."Locales/"..locale..".lua") end
local function loadCharacter(saved)
  HealHPSCharDB=saved
  local init,filter,down,menu,scroll=assert(loadstring(source.."\nreturn ensureDB, filterRows, foreverDownrank, filterEntries, function(v) if v then offset=v end return offset end"))("ShengHealing", {UI={}})
  return init(),filter,down,menu,scroll
end
local db,filter,down=loadCharacter({sort="hps"})
assert(db.hideZeroBonus==true,"existing characters default to hiding 0% ranks")
local function row(id,rank,learn,value)
  return {f={ids={id}},rank=rank,down=down(60,learn),hps=value,hpm=value,shown=value,bonusPart=0}
end
local zero,low,full=row(1,1,23,100),row(1,2,24,3),row(1,3,43,2)
assert(zero.down==0 and math.abs(low.down-.05)<1e-6 and full.down==1)
local list,hidden=filter({zero,low,full},"single")
assert(hidden and #list==2 and list[1]==low and list[2]==full,"keep 5% and full even with zero bonus gear")
assert(#filter({zero,low,full},"single",true)==3,"raw filter menu must keep every rank")
local empty,removed=filter({zero},"single")
assert(#empty==0 and removed)
local _,none=filter({zero},"group")
assert(not none,"empty tab differs from filtered tab")
for _,mode in ipairs({"group","cd"}) do
  local r=row(2,1,20,50)
  r.f.group=mode=="group"
  r.isCd=mode=="cd"
  assert(#filter({r},mode)==0 and #filter({r},mode,true)==1)
end
local alt={low,alt={zero,full}}
assert(#filter(alt,"single")==2 and #filter(alt,"single",true)==3)
db.top3=true
local ranked=filter({zero,low,full,row(3,1,45,1)},"single")
assert(#ranked==3 and ranked[3].hps==1,"filter before ranking")
db.hide[1]=true
assert(#filter(alt,"single")==0 and #filter(alt,"single",true)==3)
db.hideZeroBonus=false
db,filter=loadCharacter(db)
assert(db.hideZeroBonus==false and db.hide[1] and db.top3)
db.hide[1]=nil
assert(#filter(alt,"single")==3 and #alt==1 and alt.alt[1]==zero)
local fresh,selectRows,_,menu,scroll=loadCharacter(nil)
assert(fresh.hideZeroBonus==true)
local refreshed=0
function HealHPS_Refresh() refreshed=refreshed+1 end
scroll(4)
local entries=menu({zero})
assert(#entries==3 and entries[1][3]==true and entries[3][3]==true)
entries[1][2]()
assert(not fresh.hideZeroBonus and scroll()==0 and refreshed==1)
assert(menu({zero})[1][3]==false and #selectRows({zero},"single")==1)
function UnitClass() return "Priest","PRIEST" end
function CopyTable(t) local copy={} for k,v in pairs(t) do copy[k]=v end return copy end
DEFAULT_CHAT_FRAME={AddMessage=function() end}
SlashCmdList.HEALHPS("reset")
assert(HealHPSCharDB.hideZeroBonus and type(HealHPSCharDB.hide)=="table","reset must restore valid filter settings")
for _,locale in ipairs(locales) do
  local label=locale=="zhTW" and "隱藏治療加成 0% 的等級" or HealHPS_Locales[locale].ui["隱藏治療加成 0% 的等級"]
  assert(label and label:find("0%",1,true),locale)
end
print("Zero-bonus rank filter: defaults, toggle, modes, ranking, alternatives and ten locales passed")
