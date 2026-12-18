-- Spellbook and tooltips are synthetic. The rows and the two simulators are real.
local path = "addon/ShengHealing/"
SlashCmdList={}
C_Timer={After=function() end}
function CreateFrame() return {SetScript=function() end,RegisterEvent=function() end} end
function GetBuildInfo() return "1.60.1" end
function GetLocale() return "zhTW" end
function UnitLevel() return 60 end
function UnitPowerMax() return 12000 end
function GetManaRegen() return 0,0 end
function GetSpellCritChance() return 0 end
local bonus, talent, rank = 0, nil, 0
function GetSpellBonusHealing() return bonus end
function GetNumTalentTabs() return 1 end
function GetNumTalents() return 1 end
function GetTalentInfo() return talent,nil,nil,nil,rank,1 end
dofile(path.."Data.lua")
dofile(path.."Locales/zhTW.lua")
dofile(path.."Locales/enUS.lua")
local f=assert(io.open(path.."Core.lua","rb"))
local source=f:read("*a")
f:close()
local function character(class,book)
  function UnitClass() return class,class end
  HealHPSCharDB={mode="group",targets=3,downrank=false,desc="base",oath=true}
  local init,compute,api,tank,group=assert(loadstring(source.."\nreturn ensureDB,compute,API,analyze,analyzeGroup"))("ShengHealing",{UI={}})
  api.Spellbook=function() return book end
  local db=init()
  local function row(key,rank)
    for _,r in ipairs(compute()) do if r.key==key and r.rank==rank then return r end end
    error("missing "..key.." "..rank)
  end
  return row,api,db,tank,group
end
local function near(actual,want)
  assert(math.abs(actual-want)<1e-6,tostring(actual).." ~= "..want)
end
local pal,api,opts=character("PALADIN",{
  {id=20930,name="神聖震擊",sub="等級 4"},{id=1311595,name="聖光戒備",sub="等級 3"},
  {id=1310911,name="聖光戒備",sub="等級 1"},{id=1311590,name="聖光戒備",sub="等級 2"},
  {id=19943,name="聖光閃現",sub="等級 6"},{id=25292,name="聖光術",sub="等級 9"}})
for i,v in ipairs({274,374,552,768}) do near(pal("hs",i).perHeal,v) end
local vigilMana={585,800,1070}
for i,v in ipairs(vigilMana) do
  local r=pal("vigil",i)
  local total=({324,487,704})[i]*3+768
  near(r.mana,v)
  near(r.manaEff,v+325)
  near(r.totalHeal,total)
  near(r.hps,total/3)
  near(r.hpm,total/(v+325))
end
talent,rank="聖光誓言",1
for _,amounts in ipairs({{175,345,350,600},{350,600,350,600},{370,605,370,605}}) do
  api.Desc=function(id)
    if id==1328548 then return "聖光術提高600點，聖光閃現提高"..amounts[1].."點，神聖震擊提高"..amounts[2].."點。" end
    if id==20930 then return "為盟友恢復738至798點生命力。" end
  end
  near(pal("hl",9).oathAdd,600)
  near(pal("fol",6).oathAdd,amounts[3])
  local total=704*3+768+amounts[4]
  near(pal("vigil",3).hpm,total/1395)
  near(pal("vigil",3).hps,total/3)
  near(pal("hs",4).perHeal,768+amounts[4])
  near(pal("hs",2).oathAdd,amounts[4]*0.6)
end
talent,rank=nil,0
api.Desc=function() return "為盟友恢復369至399點生命力。" end
near(pal("hs",4).perHeal,768)
api.Desc=function() return "為盟友恢復800至900點生命力。" end
near(pal("hs",4).perHeal,850)
opts.desc,bonus="incl",100
near(pal("hs",4).perHeal,850) -- current tooltip already includes bonuses
api.Desc=function() return "為盟友恢復412至442點生命力。" end
near(pal("hs",4).perHeal,768+42.9) -- stale, including equipment
api.Desc=function() return "為盟友恢復781至841點生命力。" end
near(pal("hs",4).perHeal,811) -- current tooltip, no second application
api.Desc=function() return nil end
near(pal("hs",4).perHeal,768+42.9) -- only the base doubled
opts.desc,bonus="base",0
for j,cost in ipairs({{730,1000,1340},vigilMana}) do
  api.PowerCost=function(id)
    local i=({[1310911]=1,[1311590]=2,[1311595]=3})[id]
    if i then return {{cost=cost[i]}} end
  end
  for i,v in ipairs(vigilMana) do
    local r=pal("vigil",i)
    near(r.manaEff,v+325)
    assert(r.src.mana==(j==1 and "資料" or "遊戲"))
  end
end
api.PowerCost=function(id) if id==1311595 then return {{cost=995}} end end
near(pal("vigil",3).manaEff,995+325)
-- Same add-on can be loaded on Era. A missing tooltip must not import Forever shield buffs.
GetBuildInfo=function() return "1.15.8" end
local era=character("PRIEST",{{id=17,name="真言術：盾",sub="等級 1"},{id=10901,name="真言術：盾",sub="等級 10"}})
for i,v in ipairs({44,86,154,226,291,368,470,591,749,928}) do near(era("pws",i).perHeal,v) end
GetBuildInfo=function() return "1.60.1" end
local priest,papi,pdb=character("PRIEST",{{id=17,name="真言術：盾",sub="等級 1"},{id=1316995,name="懺悟",sub="等級 4"},{id=10901,name="真言術：盾",sub="等級 10"}})
for i,v in ipairs({756,1200,1608,2550}) do near(priest("pen",i).perHeal,v) end
for i,v in ipairs({57,112,200,294,378,478,564,680,801,928}) do
  local r=priest("pws",i)
  near(r.perHeal,v)
  near(r.hps,v/1.5)
  near(r.hpm,v/r.mana)
  near(r.cd,15)
end
near(priest("pws",1).perHeal,57)
bonus,pdb.absorb=100,15
near(priest("pws",1).perHeal,(57+10)*1.15)
pdb.desc="incl"
papi.Desc=function(id) if id==17 then return "吸收77點傷害。" end end
near(priest("pws",1).perHeal,77)
bonus=0
papi.PowerCost=function(id) if id==10901 then return {{cost=200}} end end
near(priest("pws",10).mana,200)
local shaman,sapi,db,tank,group=character("SHAMAN",{
  {id=1239243,name="激流",sub="等級 3"},{id=10623,name="治療鍊",sub="等級 3"},
  {id=25357,name="治療波",sub="等級 10"}})
bonus=100
for i,v in ipairs({534,690,966}) do
  local r=shaman("ript",i)
  near(r.perHeal,v+120)
  near(r.hps,(v+120)/15)
  near(r.hpm,(v+120)/r.mana)
  assert(r.cd==8)
end
sapi.BaseCooldown=function(id) if id==1239243 then return 12000 end end
near(shaman("ript",3).cd,8)
sapi.BaseCooldown=function(id) if id==1239243 then return 8000 end end
near(shaman("ript",3).cd,8)
sapi.SpellInfo=function(id) if id==10623 then return "治療鍊",2000 end end
sapi.PowerCost=function(id) if id==10623 then return {{cost=365}} end end
db.oath=false
local ch=shaman("ch",3)
local h=ch.perHeal
near(ch.totalHeal,h*1.75)
db.oath=true
ch=shaman("ch",3)
near(ch.totalHeal,h*2.25)
near(ch.hpm,h*2.25/365)
near(ch.hps,h*2.25/2)
db.mode="analysis"
assert(#tank().list>0 and #group().list>0)
print("Forever 12/15: Holy Shock, Vigil, Oath, Penance, Shield, Riptide and Chain Heal OK")

-- Only enough mana for one rank 3 Riptide. At +100 healing, each tick is
-- 161 + 100 * 20% = 181. The cast happens at simulation time 0.1s.
function UnitPowerMax() return 230 end
db.gAoe,db.gTankHp,db.anaHp=0,99999,99999
db.gTankHit,db.anaHit,db.gTankGap,db.anaGap=300,300,2,2
for _,case in ipairs({{0.1,1},{3,1},{3.1,2},{15,5},{15.1,6}}) do
  db.fight,db.gFight=case[1],case[1]
  for _,simulate in ipairs({tank,group}) do
    local found=false
    for _,v in ipairs(simulate().list) do
      if v.name:find("激流 3",1,true) then
        assert(v.casts==1)
        near(v.over,181)
        near(v.healed+v.over,181*case[2])
        found=true
      end
    end
    assert(found,"missing Riptide rotation")
  end
end
print("Tank and group: 6 Riptide ticks from application to 15s, one cast each")
