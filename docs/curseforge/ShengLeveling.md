**專案名稱：** 阿聖練等幫手 ShengLeveling
**授權（License）：** GPL-3.0（路線資料使用 Questie／QuestieDB 的資料，必須是 GPL-3.0）
**系列：** 阿聖 Sheng（另有 阿聖治療幫手 ShengHealing、阿聖專業幫手 ShengProfession）
**摘要（Summary，一行）：** Horde and Alliance 1–60 guides for WoW Forever with travel tips, dungeon prerequisites, Onyxia attunement and solo farming spots. Preview affected follow-up quests before skipping in the 1.16 beta.
**分類：** Quests & Leveling、Map & Minimap
**語言：** 支援 10 種語系，預設跟隨遊戲語言。
**選用相依（Optional dependency）：** Questie（地圖標點）、WaypointUI（箭頭導航）

---

# ShengLeveling (WoW Forever)

Horde and Alliance 1–60 leveling route. No guide to look up, no guessing where to go next: the step bar tells you what to do now and moves on when it is done.

## Features

**Step bar**
- Shows only the current step; accepting, killing and turning in move it forward.
- Quests close to where you are heading are listed underneath so you can do them together.
- **Skip preview (1.16 beta)** — If skipping a quest would also skip follow-ups, review their names and IDs first. Use the arrows or mouse wheel to change pages. Choose **Yes** to skip, or **No** or **Esc** to keep your progress.
- **On-the-way quests**: kill and collect quests whose mobs are spread over a zone are marked **Roam** and stay at the bottom of the bar with their progress. They don't take over the current step; kill them as you pass and they are turned in once done. Quests that unlock follow-ups are still done in order.
- Reads your quest log to work out where you are, so going out of order or to the wrong place realigns on its own. Missed quests are listed.
- Starting zone is your choice, not tied to race; class quests only for your class.
- When a quest needs an item from a vendor, a **Buy** step shows who sells it and how many you have.

**Auto accept / turn in**
- Quests on the route are accepted and turned in automatically. With more than one reward to choose, you pick.
- Gray (too low level) quests are not auto-accepted.
- In a group, escort and event quests that start for the whole party are not auto-accepted; accept them yourself when everyone is ready.

**Target macro and quest items**
- The **Quest Target** macro targets the mob your quest needs and marks nearby quest mobs with a raid icon. Bindable in Key Bindings.
- The current step's quest item gets a button on the step bar (bindable too) and an optional auto-updated macro.

**Map and navigation**
- Numbered pins for the current step and the next 10 steps on the world map (adjustable) and the next few on the minimap, including quest objective areas (where to kill or loot). Shape and color show accept / do / turn in. Spread-out mobs are merged into a few groups; the arrow goes to the nearest one and the others are drawn faded.
- Select **Onyxia attunement** at the bottom of the route list to follow your faction’s quest chain through the Drakefire Amulet. The regular leveling route stays separate.
- Travel steps check your bind location, Hearthstone cooldown, available flight paths and current continent. Shamans can use Astral Recall when it is ready.
- Waypoint to the current step through **WaypointUI** if installed, otherwise the game's own map pin. Click the step bar to reset it to the current step.

**Hints**
- Detours: a nearby quest worth doing gets **Go**; the bar then shows the original step with **Back** to return to the route.
- Leaving a zone with quests that matter later, missing prerequisites, class training, repair, new flight masters and danger areas. Opening the flight map records every flight point you already know, and warns in chat when the current step’s destination (or a flight point on the way) is not discovered yet.
- When quest XP will not reach the next zone's level, worthwhile side quests are added back, then a grinding spot is suggested.
- Optional quests are marked, including long detours with nothing else nearby; they stay off the route unless you enable them or need the XP.
- Bag item tooltips warn when a later quest needs the item.

**Dungeons**
- Gold labels identify dungeon prerequisites as you level. Hover over a step to see the related dungeons. The guide reminds you to pick up these quests along the way.
- Inside a dungeon, only that dungeon's quests are shown, each with a line saying where it is and how to get there; the tooltip shows the kill order.
- Quests turned in inside the dungeon show who to hand them to; after you leave, ready dungeon turn-ins nearby are suggested as detours.
- Dungeons with all quests turned in are marked Done.
- Click a dungeon quest to point the arrow and the Quest Target macro at its NPC or mobs; both return to the route once you accept, finish or turn it in.

**Farm tab**
- 163 grinding spots for leveling while making gold, levels 1–60, sorted by gold and XP per hour (gold only at 60). Pick a level band and sort at the top.
- Click a spot to point the arrow at the densest spawn and set the Quest Target macro to that mob.
- Income counts coin, gray vendor trash, BoE greens/blues and the most valuable drops; Auctionator scans give your realm's prices.
- Caster and ranged mobs are tagged, with abilities that make AoE pulls harder (fear, flee, call for help…).

**Settings**
- Size, width, font size and fade on the main page; opacity, pin details and positions under Advanced. Hover a setting to see what it does.

**Language**
- Switch the interface language under Settings › Other (default: client language).
- English, Traditional and Simplified Chinese, German, French, Spanish (Spain / Mexico), Russian, Korean and Portuguese, following your client language. Quest, NPC and mob names and the target macro use the game's names.

## Commands

- `/slv` toggle the step bar (`/lv`, `/metro` also work)
- `/slv config` settings
- `/slv macro` create the Quest Target macro
- `/slv reset` realign with your quest log
- `/slv minimap` show the minimap button (left-click: step bar, right-click: settings)
- `/slv lang en|zh|zhCN|deDE|frFR|esES|esMX|ruRU|koKR|ptBR|auto` interface language, applies after `/reload`
- `/slv rec on|off|export|clear` in-game route recording (stored locally, used to fix the route)
- `/slv probe` diagnostic report (attach it to bug reports)

## Requirements

- Optional: **Questie** for world map and minimap pins (uses its HereBeDragons library). **WaypointUI** for the arrow.

## Notes

- The addon loads only your own faction's route. Both routes include WoW Forever's new zones Riverglades and Mount Hyjal.
- Hearthstone steps: "Hearth to X" ticks when you arrive in X; "Set hearth" ticks when you bind at the inn.
- The Alliance route is built on the quest order of the TUGs Guidelime guide and has not been played through in game yet; reports are welcome.
- Route order follows the WoW Forever leveling videos by Bilibili creator 奇怪小鸭, refined with other public routes. Quest, NPC and coordinate data from Questie / QuestieDB (GPL-3.0).

---

# 阿聖練等幫手（魔獸世界：永恆）

部落與聯盟 1–60 練等路線。不用自己查攻略、不用想下一步去哪：步驟列只告訴你現在做什麼，做完自動跳下一步。

## 功能

**步驟列**
- 只顯示目前該做的事，接、殺、交任務後自動往下走。
- 往目的地附近可以一起做的任務列在下面。
- **略過前確認（1.16 測試版）**　略過任務會連帶影響後續時，先列出任務名稱和編號。用箭頭或滾輪翻頁，按「是」才略過，按「否」或 Esc 保留進度。
- **順路任務**：怪散在整區的殺怪、收集任務標成「順」，常駐在步驟列下方顯示進度，不搶目前步驟，路上遇到就打，打完才排去交；會開後續任務的照順序先做。
- 照任務日誌判斷你走到哪，跳著做、跑錯地方都會自己對齊；漏掉的任務會列出來。
- 新手村可以自選，不綁種族；職業任務只顯示你這個職業的。
- 任務要用的東西需要向商人買時，會有一步**買**，寫跟誰買、背包裡有幾個。

**自動接交任務**
- 路線上的任務自動接、自動交；有多個獎勵可選時由你自己挑。
- 灰名（差太多等）的任務不會自動接。
- 組隊時，護送和會讓全隊一起開始的任務不自動接，等大家準備好再自己按接受。

**選怪巨集與任務物品**
- **任務目標**巨集一鍵選取任務要打的怪，並幫附近的任務怪上團隊標記；可以在按鍵設定綁快捷鍵。
- 目前步驟要用的任務物品會出現在步驟列旁的按鈕（也能綁鍵），也可以自動建立任務物品巨集。

**地圖與導航**
- 世界地圖標出目前這步和後面 10 步（可在設定調整）、小地圖標出接下來幾步，包含任務目標地點（去哪裡打怪、撿東西）。形狀和顏色區分接、做、交。散開的怪點合成幾群，箭頭指向最近的一群，其他群畫成淡點。
- 在「路線」清單最下方選 **奧妮克希亞開門**，跟著自己陣營的任務一路拿到龍火護符。一般練等不會自動轉進這條路線。
- 交通步驟依綁定地點、爐石冷卻、已開飛行點和所在大陸提示走法。薩滿的星界傳送可用時也會提示。
- 有 **WaypointUI** 就用它導航到目前步驟，沒有就用遊戲內建的地圖標記。點一下步驟列，導航重設回目前步驟。

**提示**
- 順路任務：附近值得做的任務有**去**按鈕；去了之後提示列顯示原本的步驟，按**返回**回到路線順序。
- 離開前還有影響後續的任務、少了前置、該去學技能、修裝、還沒開的飛行點、危險區域。打開飛行地圖時會記下所有已開的鳥點；這一步要飛的地方還沒開過（或中間的鳥點沒開）會在聊天框提醒。
- 任務經驗不夠到下一區時，自動補回值得做的支線，再不夠就建議練怪地點。
- 可跳過的任務會標出來，包括要特地繞路、附近又沒別的任務的；預設不排進路線，除非你在設定開啟或經驗不夠。
- 背包物品的滑鼠提示會提醒之後的任務要用，別賣。

**副本**
- 經過時會提醒你順路接副本前置。任務名稱旁的金字會標出對應副本，滑鼠移到步驟上可查看相關副本。
- 進副本後只顯示該副本的任務，每一步寫在副本哪裡、怎麼走；滑鼠提示寫打的順序。
- 副本內回報的任務寫交給誰；出本後附近可交的副本任務會順路提示。
- 任務都交完的副本標示「已完成」。
- 點一個副本任務，箭頭和「任務目標」巨集都換成那個任務的 NPC 或怪；接到、做完或交掉後回到路線。

**刷怪分頁**
- 163 個邊練等邊賺錢的打怪點，涵蓋 1–60 級，照每小時金幣和經驗排序（60 級只看金幣）；最上面可以選等級區間和排序。
- 點一個點，箭頭指到怪最密集的地方，「任務目標」巨集換成那種怪。
- 收入算進掉錢、灰色雜物賣店、裝綁綠藍裝和最值錢的掉落；有 Auctionator 掃描就用你伺服器的價格。
- 施法怪、遠程怪會標出來，並列出恐懼、逃跑、叫人等讓群拉變難的技能。

**設定**
- 主頁面調大小、寬度、字體和淡出；透明度、標點細項和位置收在「進階」。滑鼠移到設定上會顯示說明。

**語言**
- 設定「其他」可以切換介面語言（預設跟隨客戶端）。
- 英文、繁體中文、簡體中文、德文、法文、西班牙文（西班牙／墨西哥）、俄文、韓文、葡萄牙文介面，依遊戲語言自動切換；任務、NPC、怪物名稱與選怪巨集使用遊戲裡的名稱。

## 指令

- `/slv` 開關步驟列（`/lv`、`/metro` 也能用）
- `/slv config` 設定
- `/slv macro` 建立「任務目標」巨集
- `/slv reset` 依任務日誌重新對齊
- `/slv minimap` 顯示小地圖按鈕（左鍵開關步驟列、右鍵打開設定）
- `/slv lang en|zh|zhCN|deDE|frFR|esES|esMX|ruRU|koKR|ptBR|auto` 介面語言，`/reload` 後生效
- `/slv rec on|off|export|clear` 遊戲內記錄（只存在本機，用來修正路線）
- `/slv probe` 檢查報告（回報問題時請附上）

## 需求

- 選用：**Questie**（世界地圖、小地圖標點，使用它附的 HereBeDragons）、**WaypointUI**（箭頭）。

## 注意

- 插件只載入自己陣營的路線。兩個陣營都含永恆版新區域大河林地和海加爾山。
- 爐石步驟：「爐石回 X」到了 X 才打勾；「綁爐石」在旅店綁好就打勾。
- 聯盟路線以 TUGs Guidelime 攻略的任務順序為骨架，還沒有在遊戲裡完整走過，歡迎回報問題。
- 路線站序參考 Bilibili UP 主「奇怪小鸭」的《魔兽世界无限》練級路線影片，並參考其他公開練級路線優化；任務、NPC、座標資料取自 Questie／QuestieDB（GPL-3.0）。

