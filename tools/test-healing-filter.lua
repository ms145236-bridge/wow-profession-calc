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

-- Use real Flash Heal ranks and the talent scan with a mocked spellbook.
local learned=0
function UnitLevel() return 60 end
function GetNumTalentTabs() return 1 end
function GetNumTalents() return 1 end
function GetTalentInfo() return "神聖束縛",nil,nil,nil,learned,1 end
HealHPSCharDB={mode="group",targets=10,sort="heal"}
local init,compute,selectRows,entries,detail,api,tank,group,parseOath=assert(loadstring(source.."\nreturn ensureDB,compute,filterRows,filterEntries,breakdown,API,analyze,analyzeGroup,parseOath"))("ShengHealing",{UI={}})
api.Spellbook=function() return {{id=2061,name="快速治療",sub="等級 7"}} end
api.Desc=function() return "快速治療" end
local db=init()
local rows=compute()
assert(#rows==7 and #selectRows(rows,"group")==0,"no binding without talent")
learned=1
for _,enabled in ipairs({false,true}) do
  db.oath=enabled
  for _,n in ipairs({2,5,10}) do
    db.targets=n
    rows=compute()
    local g=selectRows(rows,"group")
    assert(#g==6 and #selectRows(rows,"group",true)==7,"one combo per visible rank")
    assert(#selectRows(rows,"cd")==0 and #selectRows(rows,"single")==6 and #rows==7)
    for _,r in ipairs(g) do
      local single=rows[r.rank]
      local base=(single.min+single.max)/2
      assert(r.label=="快速治療＋神聖束縛" and r.targets==2 and r.totalHeal==base*1.5)
      assert(r.shown==r.totalHeal and r.manaEff==single.mana and r.time==single.time)
      assert(r.hps==r.shown/r.time and r.hpm==r.shown/r.manaEff and r.hpsT==r.hps and r.hpmT==r.hpm)
      assert(single.perHeal==base*(enabled and 1.5 or 1) and single.label=="快速治療")
      assert(detail(r):find("目標",1,true) and detail(r):find("自療",1,true))
    end
    assert(#entries(rows)==3)
    entries(rows)[3][2]()
    assert(#selectRows(rows,"group")==0 and #selectRows(rows,"single")==6)
    entries(rows)[3][2]()
  end
end
db.hideZeroBonus=false
assert(#selectRows(rows,"group")==7)
db.top3=true
assert(#selectRows(rows,"group")<=6)
learned=0
assert(#selectRows(compute(),"group")==0,"unlearning must clear binding")
print("Holy Binding: talent, ranks, filters, single vs group, HPS/HPM and 2/5/10 targets passed")

for _,loc in ipairs(locales) do
  if loc~="zhTW" then
    local ui=HealHPS_Locales[loc].ui
    assert(ui["神聖束縛"] and ui["對他人施放快速治療時，自己也回復治療量的 50%。群補固定顯示兩人合計，勾選後單補也計入自療。"],loc)
    local line=string.format(ui["目標 %s ＋ 自療 %s"],"800","400")
    assert(line:find("800") and line:find("400"),loc)
  end
end
learned=1
db.oath=true
db.top3=false
function GetSpellBonusHealing() return 500 end
function GetTalentInfo() return "聖光束縛",nil,nil,nil,learned,1 end
rows=compute()
local best=selectRows(rows,"group")[1]
assert(best.rank==7 and math.abs(best.totalHeal-(825+500*.429)*1.5)<1e-6)
-- Only the ally receives Flash Heal. The priest's self-heal must not affect tank
-- survival, mana estimates or the choice of emergency spell in the group sim.
function GetManaRegen() return 70,20 end
function UnitPowerMax() return 6000 end
db.mode="analysis"
db.fight=30
db.anaHit=650
local function simulate(withSelf)
  db.oath=withSelf
  local out={}
  for _,r in ipairs(tank().list) do
    out[#out+1]=table.concat({r.name,r.healed,r.mana,r.minPct,r.dead or 0,r.casts},"/")
  end
  assert(#out>=7)
  local g=assert(group().list[1])
  return table.concat(out,"|"),g.E.r.hps,g.M.r.hpm
end
local off,offHps,offHpm=simulate(false)
local on,onHps,onHpm=simulate(true)
assert(off==on,"Holy Binding self-heal leaked into tank simulation")
assert(offHps==onHps and offHpm==onHpm,"Holy Binding affected group spell ranking")
assert(math.abs(onHps-(825+500*.429)/1.5)<1e-6)
-- Synthetic tooltip examples. The amounts must come from the tooltip.
for _,amounts in ipairs({{400,175,345},{400,350,600}}) do
  local oath=parseOath("聖光術、聖光閃現和神聖震擊分別提高 "..table.concat(amounts,"、"))
  assert(oath.hl==amounts[1] and oath.fol==amounts[2] and oath.hs==amounts[3])
end
print("Priest simulation isolation and Oath tooltip parsing passed")
function InCombatLockdown() return true end
function GetSpellBonusHealing() error("read bonus in combat") end
assert(selectRows(compute(),"group")[1].totalHeal==best.totalHeal)
print("Holy Binding: localized breakdown, talent alias, bonus and combat cache passed")
