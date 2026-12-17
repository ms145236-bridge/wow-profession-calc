# HealHPS 永恆版技能查證

> **2026-12-15 [正式熱修](https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-16-2026/2403040/1)**。下方為歷史查證。新版神聖震擊與懺悟基礎治療量加倍，聖光戒備耗魔降低 20%。滿級誓言加成依序為聖光術 600、閃現 350、震擊 600。激流冷卻 8 秒，按第 0、3、6、9、12、15 秒共六跳估算，每跳係數 20%。治療鍊對帶有自身激流的第一目標增加 50%，後兩跳是否連帶增加仍待實測。各階數值見 `healer-data.js` 和 `tools/check-healer-db2.mjs`。

## 不一致清單

**癒合 9 階每次消耗 525 法力。** Classic Era 同階是 880 法力。永恆版 1–9 階依序是 70、125、170、210、250、305、370、445、525。 [Wowhead 台服 9858](https://www.wowhead.com/forever/tw/spell=9858) · [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth)

下表以永恆版客戶端基礎值比對。Wowhead 法術提示可能另計等級成長及取整，兩種口徑都列於完整表。

| 技能 | 階 | 欄位 | 插件值 → 永恆值 | 來源 |
| --- | --- | --- | --- | --- |
| 癒合（不含HoT） | 1 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 8936](https://www.wowhead.com/forever/tw/spell=8936) |
| 癒合（不含HoT） | 2 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 8938](https://www.wowhead.com/forever/tw/spell=8938) |
| 癒合（不含HoT） | 3 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 8939](https://www.wowhead.com/forever/tw/spell=8939) |
| 癒合（不含HoT） | 4 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 8940](https://www.wowhead.com/forever/tw/spell=8940) |
| 癒合（不含HoT） | 5 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 8941](https://www.wowhead.com/forever/tw/spell=8941) |
| 癒合（不含HoT） | 6 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 9750](https://www.wowhead.com/forever/tw/spell=9750) |
| 癒合（不含HoT） | 7 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 9856](https://www.wowhead.com/forever/tw/spell=9856) |
| 癒合（不含HoT） | 8 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 9857](https://www.wowhead.com/forever/tw/spell=9857) |
| 癒合（不含HoT） | 9 | 係數 | 係數 0.783 → 0.286 | [Wowhead 台服 9858](https://www.wowhead.com/forever/tw/spell=9858) |
| 癒合 | 1 | 係數、HoT 係數 | 係數 0.783 → 0.286；HoT 係數 未填 → 0.497 | [Wowhead 台服 8936](https://www.wowhead.com/forever/tw/spell=8936) |
| 癒合 | 2 | HoT 預設量、係數 | 無獨立底值 → 154/21 秒，係數 0.497 | [Wowhead 台服 8938](https://www.wowhead.com/forever/tw/spell=8938) |
| 癒合 | 3 | HoT 預設量、係數 | 無獨立底值 → 224/21 秒，係數 0.497 | [Wowhead 台服 8939](https://www.wowhead.com/forever/tw/spell=8939) |
| 癒合 | 4 | HoT 預設量、係數 | 無獨立底值 → 294/21 秒，係數 0.497 | [Wowhead 台服 8940](https://www.wowhead.com/forever/tw/spell=8940) |
| 癒合 | 5 | HoT 預設量、係數 | 無獨立底值 → 364/21 秒，係數 0.497 | [Wowhead 台服 8941](https://www.wowhead.com/forever/tw/spell=8941) |
| 癒合 | 6 | HoT 預設量、係數 | 無獨立底值 → 476/21 秒，係數 0.497 | [Wowhead 台服 9750](https://www.wowhead.com/forever/tw/spell=9750) |
| 癒合 | 7 | HoT 預設量、係數 | 無獨立底值 → 616/21 秒，係數 0.497 | [Wowhead 台服 9856](https://www.wowhead.com/forever/tw/spell=9856) |
| 癒合 | 8 | HoT 預設量、係數 | 無獨立底值 → 791/21 秒，係數 0.497 | [Wowhead 台服 9857](https://www.wowhead.com/forever/tw/spell=9857) |
| 癒合 | 9 | 係數、HoT 係數 | 係數 0.783 → 0.286；HoT 係數 未填 → 0.497 | [Wowhead 台服 9858](https://www.wowhead.com/forever/tw/spell=9858) |
| 寧靜 | 1 | 原生冷卻（秒） | 原生冷卻（秒） 600 → 300 | [Wowhead 台服 740](https://www.wowhead.com/forever/tw/spell=740) |
| 寧靜 | 2 | 原生冷卻（秒） | 原生冷卻（秒） 600 → 300 | [Wowhead 台服 8918](https://www.wowhead.com/forever/tw/spell=8918) |
| 寧靜 | 3 | 原生冷卻（秒） | 原生冷卻（秒） 600 → 300 | [Wowhead 台服 9862](https://www.wowhead.com/forever/tw/spell=9862) |
| 寧靜 | 4 | 原生冷卻（秒） | 原生冷卻（秒） 600 → 300 | [Wowhead 台服 9863](https://www.wowhead.com/forever/tw/spell=9863) |
| 野性痊癒 | 1 | 係數、HoT 總量 | 0.231（舊每跳 0.033 × 7） → 每跳 0.066；280 → 提示 336，衰減後的完整總量與有效係數【需遊戲實測】 | [Wowhead 台服 408120](https://www.wowhead.com/forever/tw/spell=408120) · [野性痊癒熱修](https://www.wowhead.com/forever/news/restoration-druid-change-to-wild-growth-in-wow-forever-383851) · [SpellEffect](https://wago.tools/db2/SpellEffect/csv?build=1.60.1.70938&locale=enUS) |
| 野性痊癒 | 2 | 係數、HoT 總量 | 0.231（舊每跳 0.033 × 7） → 每跳 0.066；420 → 提示 493，衰減後的完整總量與有效係數【需遊戲實測】 | [Wowhead 台服 1238214](https://www.wowhead.com/forever/tw/spell=1238214) · [野性痊癒熱修](https://www.wowhead.com/forever/news/restoration-druid-change-to-wild-growth-in-wow-forever-383851) · [SpellEffect](https://wago.tools/db2/SpellEffect/csv?build=1.60.1.70938&locale=enUS) |
| 野性痊癒 | 3 | 係數、HoT 總量 | 0.231（舊每跳 0.033 × 7） → 每跳 0.066；679 → 提示 769，衰減後的完整總量與有效係數【需遊戲實測】 | [Wowhead 台服 1238215](https://www.wowhead.com/forever/tw/spell=1238215) · [野性痊癒熱修](https://www.wowhead.com/forever/news/restoration-druid-change-to-wild-growth-in-wow-forever-383851) · [SpellEffect](https://wago.tools/db2/SpellEffect/csv?build=1.60.1.70938&locale=enUS) |
| 真言術：盾 | 1–10 | 原生冷卻／同目標間隔 | 15 秒（插件同目標口徑）→ 原生 4 秒；同目標仍 15 秒，護盾持續 30 秒 | [Wowhead 台服 17](https://www.wowhead.com/forever/tw/spell=17) · [Wowhead 台服 6788](https://www.wowhead.com/forever/tw/spell=6788) |
| 懺悟 | 1 | 治療量 | 治療量 399 → 378 | [Wowhead 台服 402174](https://www.wowhead.com/forever/tw/spell=402174) · [Wowhead 台服 402289](https://www.wowhead.com/forever/tw/spell=402289) · [Wowhead 台服 402277](https://www.wowhead.com/forever/tw/spell=402277) |
| 懺悟 | 1 | 家族識別 ID | 47540 → 402174（永恆 1 階主法術） | [Wowhead 台服 402174](https://www.wowhead.com/forever/tw/spell=402174) · [Wowhead 台服 402289](https://www.wowhead.com/forever/tw/spell=402289) · [Wowhead 台服 402277](https://www.wowhead.com/forever/tw/spell=402277) |
| 懺悟 | 2 | 治療量 | 治療量 624 → 600 | [Wowhead 台服 1240720](https://www.wowhead.com/forever/tw/spell=1240720) · [Wowhead 台服 1240723](https://www.wowhead.com/forever/tw/spell=1240723) · [Wowhead 台服 1240732](https://www.wowhead.com/forever/tw/spell=1240732) |
| 懺悟 | 3 | 治療量 | 治療量 837 → 804 | [Wowhead 台服 1240721](https://www.wowhead.com/forever/tw/spell=1240721) · [Wowhead 台服 1240724](https://www.wowhead.com/forever/tw/spell=1240724) · [Wowhead 台服 1240733](https://www.wowhead.com/forever/tw/spell=1240733) |
| 神聖新星（治療） | 1 | 治療量 | 治療量 50–57 → 47–55 | [Wowhead 台服 15237](https://www.wowhead.com/forever/tw/spell=15237) · [Wowhead 台服 23455](https://www.wowhead.com/forever/tw/spell=23455) |
| 神聖新星（治療） | 2 | 治療量 | 治療量 80–90 → 77–87 | [Wowhead 台服 15430](https://www.wowhead.com/forever/tw/spell=15430) · [Wowhead 台服 23458](https://www.wowhead.com/forever/tw/spell=23458) |
| 神聖新星（治療） | 3 | 治療量 | 治療量 111–127 → 108–124 | [Wowhead 台服 15431](https://www.wowhead.com/forever/tw/spell=15431) · [Wowhead 台服 23459](https://www.wowhead.com/forever/tw/spell=23459) |
| 神聖新星（治療） | 4 | 治療量 | 治療量 151–175 → 147–171 | [Wowhead 台服 27799](https://www.wowhead.com/forever/tw/spell=27799) · [Wowhead 台服 27803](https://www.wowhead.com/forever/tw/spell=27803) |
| 神聖新星（治療） | 5 | 治療量 | 治療量 225–259 → 221–255 | [Wowhead 台服 27800](https://www.wowhead.com/forever/tw/spell=27800) · [Wowhead 台服 27804](https://www.wowhead.com/forever/tw/spell=27804) |
| 神聖震擊 | 1 | 家族識別 ID | 20473（永恆 2 階）→ 1311606（永恆 1 階） | [Wowhead 台服 1311606](https://www.wowhead.com/forever/tw/spell=1311606) · [Wowhead 台服 1311605](https://www.wowhead.com/forever/tw/spell=1311605) · [Wowhead 台服 20473](https://www.wowhead.com/forever/tw/spell=20473) |
| 聖光守望→震擊 | 1 | 係數、治療量 | 係數 0 → 0.143；治療量 325–343 → 315–333 | [Wowhead 台服 1310911](https://www.wowhead.com/forever/tw/spell=1310911) · [Wowhead 台服 1310912](https://www.wowhead.com/forever/tw/spell=1310912) |
| 聖光守望→震擊 | 1–3 | 台服名稱、主法術 ID | 聖光守望、未填 → 聖光戒備，1310911／1311590／1311595 | [Wowhead 台服 1310911](https://www.wowhead.com/forever/tw/spell=1310911) · [Wowhead 台服 1311590](https://www.wowhead.com/forever/tw/spell=1311590) · [Wowhead 台服 1311595](https://www.wowhead.com/forever/tw/spell=1311595) |
| 聖光守望→震擊 | 2 | 係數、治療量 | 係數 0 → 0.143；治療量 486–514 → 473–501 | [Wowhead 台服 1311590](https://www.wowhead.com/forever/tw/spell=1311590) · [Wowhead 台服 1311591](https://www.wowhead.com/forever/tw/spell=1311591) |
| 聖光守望→震擊 | 3 | 係數 | 係數 0 → 0.143 | [Wowhead 台服 1311595](https://www.wowhead.com/forever/tw/spell=1311595) · [Wowhead 台服 1311596](https://www.wowhead.com/forever/tw/spell=1311596) |

持續時間另核對了三種光環。真言術：盾的護盾 30 秒、癒合禱言每跳後 30 秒、聖光戒備標記 30 秒。這三種的插件 dur 留空，計算中的有效施法／引導時間維持原口徑。

## 完整對照表

核對日期 2026-11-13（台北）。涵蓋 Data.lua 的 24 個技能家族、141 筆已存階級，以及完整癒合家族缺少獨立底值的 7 階。共 148 列、139 個不同的玩家法術 ID。

基礎量取永恆 1.60.1.70938 客戶端 DB2。直接範圍以 EffectBasePointsF × (1 ± Variance ÷ 2) 四捨五入。固定週期量採每跳基礎值 × 跳數。係數為天賦、裝備、降階修正前的比例。表內冷卻為未加天賦的原生冷卻；— 表示不適用。

DB2 · [SpellEffect](https://wago.tools/db2/SpellEffect/csv?build=1.60.1.70938&locale=enUS) · [SpellPower](https://wago.tools/db2/SpellPower/csv?build=1.60.1.70938&locale=enUS) · [SpellLevels](https://wago.tools/db2/SpellLevels/csv?build=1.60.1.70938&locale=enUS) · [SpellMisc](https://wago.tools/db2/SpellMisc/csv?build=1.60.1.70938&locale=enUS) · [SpellCooldowns](https://wago.tools/db2/SpellCooldowns/csv?build=1.60.1.70938&locale=enUS) · [SpellCastTimes](https://wago.tools/db2/SpellCastTimes/csv?build=1.60.1.70938&locale=enUS) · [SpellDuration](https://wago.tools/db2/SpellDuration/csv?build=1.60.1.70938&locale=enUS) · [台服 SpellName](https://wago.tools/db2/SpellName/csv?build=1.60.1.70938&locale=zhTW)

此次核對的 DB2 基礎數值在插件標註的 70790 至 70888 一致，70938 更新了野性痊癒三階的週期係數。來源中的技能基礎值可逐欄核對。伺服器腳本的結算與實際降階倍率未在遊戲內量測。

### 德魯伊

#### 癒合（不含HoT）（Regrowth）

此家族只計直接治療。HoT 欄列同一法術附帶的效果供核對。插件的 0.783 等於直接係數 0.286 加上完整 HoT 0.497，會把整個法術的加成算進直接段。

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 癒合（不含HoT） | 1 | 12 | 70 | 2 秒 | 0 秒 | 80–94 | 91／21 秒 | 21 秒 | 0.286 直接 | 89–103 ＋ 91/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 8936](https://www.wowhead.com/forever/tw/spell=8936) |
| 癒合（不含HoT） | 2 | 18 | 125 | 2 秒 | 0 秒 | 153–175 | 154／21 秒 | 21 秒 | 0.286 直接 | 165–188 ＋ 154/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 8938](https://www.wowhead.com/forever/tw/spell=8938) |
| 癒合（不含HoT） | 3 | 24 | 170 | 2 秒 | 0 秒 | 219–251 | 224／21 秒 | 21 秒 | 0.286 直接 | 235–266 ＋ 224/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 8939](https://www.wowhead.com/forever/tw/spell=8939) |
| 癒合（不含HoT） | 4 | 30 | 210 | 2 秒 | 0 秒 | 292–330 | 294／21 秒 | 21 秒 | 0.286 直接 | 310–348 ＋ 294/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 8940](https://www.wowhead.com/forever/tw/spell=8940) |
| 癒合（不含HoT） | 5 | 36 | 250 | 2 秒 | 0 秒 | 370–418 | 364／21 秒 | 21 秒 | 0.286 直接 | 391–438 ＋ 364/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 8941](https://www.wowhead.com/forever/tw/spell=8941) |
| 癒合（不含HoT） | 6 | 42 | 305 | 2 秒 | 0 秒 | 474–534 | 476／21 秒 | 21 秒 | 0.286 直接 | 498–557 ＋ 476/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 9750](https://www.wowhead.com/forever/tw/spell=9750) |
| 癒合（不含HoT） | 7 | 48 | 370 | 2 秒 | 0 秒 | 608–682 | 616／21 秒 | 21 秒 | 0.286 直接 | 635–708 ＋ 616/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 9856](https://www.wowhead.com/forever/tw/spell=9856) |
| 癒合（不含HoT） | 8 | 54 | 445 | 2 秒 | 0 秒 | 771–863 | 791／21 秒 | 21 秒 | 0.286 直接 | 801–893 ＋ 791/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 9857](https://www.wowhead.com/forever/tw/spell=9857) |
| 癒合（不含HoT） | 9 | 60 | 525 | 2 秒 | 0 秒 | 965–1077 | 994／21 秒 | 21 秒 | 0.286 直接 | 999–1111 ＋ 994/21秒 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 9858](https://www.wowhead.com/forever/tw/spell=9858) |

#### 癒合（Regrowth）

每 3 秒一跳，共 7 跳。全階直接係數 0.286、HoT 每跳 0.071、全程 HoT 0.497。插件只存 1、9 階獨立底值，2–8 階借用直接家族的欄位，再從遊戲說明解析 HoT。現行資料計算將 0.783 全加在直接段。 [Wowhead 台服 9858](https://www.wowhead.com/forever/tw/spell=9858)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 癒合 | 1 | 12 | 70 | 2 秒 | 0 秒 | 80–94 | 91／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 89–103 ＋ 91/21秒 | 係數、HoT 係數不同，其餘適用欄位一致 | [Wowhead 台服 8936](https://www.wowhead.com/forever/tw/spell=8936) |
| 癒合 | 2 | 18 | 125 | 2 秒 | 0 秒 | 153–175 | 154／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 165–188 ＋ 154/21秒 | 無獨立 HoT 底值。直接欄沿用 rg，HoT 由遊戲讀取。 | [Wowhead 台服 8938](https://www.wowhead.com/forever/tw/spell=8938) |
| 癒合 | 3 | 24 | 170 | 2 秒 | 0 秒 | 219–251 | 224／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 235–266 ＋ 224/21秒 | 無獨立 HoT 底值。直接欄沿用 rg，HoT 由遊戲讀取。 | [Wowhead 台服 8939](https://www.wowhead.com/forever/tw/spell=8939) |
| 癒合 | 4 | 30 | 210 | 2 秒 | 0 秒 | 292–330 | 294／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 310–348 ＋ 294/21秒 | 無獨立 HoT 底值。直接欄沿用 rg，HoT 由遊戲讀取。 | [Wowhead 台服 8940](https://www.wowhead.com/forever/tw/spell=8940) |
| 癒合 | 5 | 36 | 250 | 2 秒 | 0 秒 | 370–418 | 364／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 391–438 ＋ 364/21秒 | 無獨立 HoT 底值。直接欄沿用 rg，HoT 由遊戲讀取。 | [Wowhead 台服 8941](https://www.wowhead.com/forever/tw/spell=8941) |
| 癒合 | 6 | 42 | 305 | 2 秒 | 0 秒 | 474–534 | 476／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 498–557 ＋ 476/21秒 | 無獨立 HoT 底值。直接欄沿用 rg，HoT 由遊戲讀取。 | [Wowhead 台服 9750](https://www.wowhead.com/forever/tw/spell=9750) |
| 癒合 | 7 | 48 | 370 | 2 秒 | 0 秒 | 608–682 | 616／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 635–708 ＋ 616/21秒 | 無獨立 HoT 底值。直接欄沿用 rg，HoT 由遊戲讀取。 | [Wowhead 台服 9856](https://www.wowhead.com/forever/tw/spell=9856) |
| 癒合 | 8 | 54 | 445 | 2 秒 | 0 秒 | 771–863 | 791／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 801–893 ＋ 791/21秒 | 無獨立 HoT 底值。直接欄沿用 rg，HoT 由遊戲讀取。 | [Wowhead 台服 9857](https://www.wowhead.com/forever/tw/spell=9857) |
| 癒合 | 9 | 60 | 525 | 2 秒 | 0 秒 | 965–1077 | 994／21 秒 | 21 秒 | 0.286 直接＋0.497 HoT | 999–1111 ＋ 994/21秒 | 係數、HoT 係數不同，其餘適用欄位一致 | [Wowhead 台服 9858](https://www.wowhead.com/forever/tw/spell=9858) |

#### 治療之觸（Healing Touch）

11 階確有改動。經典 800 法力、2,267–2,677。永恆 840 法力、基礎 2,139–2,525，台服提示 2,175–2,562。 [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/healing-touch)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 治療之觸 | 1 | 1 | 25 | 1.5 秒 | 0 秒 | 37–51 | — | — | 0.429 | 40–54 | 適用欄位一致 | [Wowhead 台服 5185](https://www.wowhead.com/forever/tw/spell=5185) |
| 治療之觸 | 2 | 8 | 55 | 2 秒 | 0 秒 | 88–112 | — | — | 0.571 | 95–119 | 適用欄位一致 | [Wowhead 台服 5186](https://www.wowhead.com/forever/tw/spell=5186) |
| 治療之觸 | 3 | 14 | 110 | 2.5 秒 | 0 秒 | 179–223 | — | — | 0.714 | 188–233 | 適用欄位一致 | [Wowhead 台服 5187](https://www.wowhead.com/forever/tw/spell=5187) |
| 治療之觸 | 4 | 20 | 190 | 3 秒 | 0 秒 | 325–399 | — | — | 0.857 | 339–412 | 適用欄位一致 | [Wowhead 台服 5188](https://www.wowhead.com/forever/tw/spell=5188) |
| 治療之觸 | 5 | 26 | 280 | 3.5 秒 | 0 秒 | 493–599 | — | — | 1 | 511–616 | 適用欄位一致 | [Wowhead 台服 5189](https://www.wowhead.com/forever/tw/spell=5189) |
| 治療之觸 | 6 | 32 | 350 | 3.5 秒 | 0 秒 | 641–773 | — | — | 1 | 661–793 | 適用欄位一致 | [Wowhead 台服 6778](https://www.wowhead.com/forever/tw/spell=6778) |
| 治療之觸 | 7 | 38 | 425 | 3.5 秒 | 0 秒 | 818–978 | — | — | 1 | 840–1001 | 適用欄位一致 | [Wowhead 台服 8903](https://www.wowhead.com/forever/tw/spell=8903) |
| 治療之觸 | 8 | 44 | 520 | 3.5 秒 | 0 秒 | 1071–1275 | — | — | 1 | 1097–1301 | 適用欄位一致 | [Wowhead 台服 9758](https://www.wowhead.com/forever/tw/spell=9758) |
| 治療之觸 | 9 | 50 | 630 | 3.5 秒 | 0 秒 | 1388–1644 | — | — | 1 | 1417–1674 | 適用欄位一致 | [Wowhead 台服 9888](https://www.wowhead.com/forever/tw/spell=9888) |
| 治療之觸 | 10 | 56 | 755 | 3.5 秒 | 0 秒 | 1762–2078 | — | — | 1 | 1795–2111 | 適用欄位一致 | [Wowhead 台服 9889](https://www.wowhead.com/forever/tw/spell=9889) |
| 治療之觸 | 11 | 60 | 840 | 3.5 秒 | 0 秒 | 2139–2525 | — | — | 1 | 2175–2562 | 適用欄位一致 | [Wowhead 台服 25297](https://www.wowhead.com/forever/tw/spell=25297) |

#### 回春術（Rejuvenation）

11 階兩版皆為 360 法力、12 秒。Classic Era 共 888，永恆共 776。 [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/rejuvenation)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 回春術 | 1 | 4 | 25 | 瞬發 | 0 秒 | — | 32／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 32 | 適用欄位一致 | [Wowhead 台服 774](https://www.wowhead.com/forever/tw/spell=774) |
| 回春術 | 2 | 10 | 40 | 瞬發 | 0 秒 | — | 48／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 48 | 適用欄位一致 | [Wowhead 台服 1058](https://www.wowhead.com/forever/tw/spell=1058) |
| 回春術 | 3 | 16 | 75 | 瞬發 | 0 秒 | — | 92／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 92 | 適用欄位一致 | [Wowhead 台服 1430](https://www.wowhead.com/forever/tw/spell=1430) |
| 回春術 | 4 | 22 | 105 | 瞬發 | 0 秒 | — | 128／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 128 | 適用欄位一致 | [Wowhead 台服 2090](https://www.wowhead.com/forever/tw/spell=2090) |
| 回春術 | 5 | 28 | 135 | 瞬發 | 0 秒 | — | 168／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 168 | 適用欄位一致 | [Wowhead 台服 2091](https://www.wowhead.com/forever/tw/spell=2091) |
| 回春術 | 6 | 34 | 160 | 瞬發 | 0 秒 | — | 204／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 204 | 適用欄位一致 | [Wowhead 台服 3627](https://www.wowhead.com/forever/tw/spell=3627) |
| 回春術 | 7 | 40 | 195 | 瞬發 | 0 秒 | — | 284／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 284 | 適用欄位一致 | [Wowhead 台服 8910](https://www.wowhead.com/forever/tw/spell=8910) |
| 回春術 | 8 | 46 | 235 | 瞬發 | 0 秒 | — | 376／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 376 | 適用欄位一致 | [Wowhead 台服 9839](https://www.wowhead.com/forever/tw/spell=9839) |
| 回春術 | 9 | 52 | 280 | 瞬發 | 0 秒 | — | 496／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 496 | 適用欄位一致 | [Wowhead 台服 9840](https://www.wowhead.com/forever/tw/spell=9840) |
| 回春術 | 10 | 58 | 335 | 瞬發 | 0 秒 | — | 644／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 644 | 適用欄位一致 | [Wowhead 台服 9841](https://www.wowhead.com/forever/tw/spell=9841) |
| 回春術 | 11 | 60 | 360 | 瞬發 | 0 秒 | — | 776／12 秒 | 12 秒 | 0.8（0.2/跳 × 4） | 776 | 適用欄位一致 | [Wowhead 台服 25299](https://www.wowhead.com/forever/tw/spell=25299) |

#### 寧靜（Tranquility）

DB2 和逐階法術頁是引導 10 秒，冷卻 300 秒，每 2 秒一跳，共 5 跳。每跳 0.067，完整引導 0.335。 [Wowhead 台服 9863](https://www.wowhead.com/forever/tw/spell=9863)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 寧靜 | 1 | 30 | 375 | 引導 10 秒 | 300 秒 | 435 完整引導 | — | 10 秒（引導） | 0.335（0.067/跳 × 5） | 91 × 5 = 455 | 原生冷卻（秒）不同，其餘適用欄位一致 | [Wowhead 台服 740](https://www.wowhead.com/forever/tw/spell=740) |
| 寧靜 | 2 | 40 | 505 | 引導 10 秒 | 300 秒 | 645 完整引導 | — | 10 秒（引導） | 0.335（0.067/跳 × 5） | 133 × 5 = 665 | 原生冷卻（秒）不同，其餘適用欄位一致 | [Wowhead 台服 8918](https://www.wowhead.com/forever/tw/spell=8918) |
| 寧靜 | 3 | 50 | 695 | 引導 10 秒 | 300 秒 | 980 完整引導 | — | 10 秒（引導） | 0.335（0.067/跳 × 5） | 201 × 5 = 1005 | 原生冷卻（秒）不同，其餘適用欄位一致 | [Wowhead 台服 9862](https://www.wowhead.com/forever/tw/spell=9862) |
| 寧靜 | 4 | 60 | 925 | 引導 10 秒 | 300 秒 | 1425 完整引導 | — | 10 秒（引導） | 0.335（0.067/跳 × 5） | 291 × 5 = 1455 | 原生冷卻（秒）不同，其餘適用欄位一致 | [Wowhead 台服 9863](https://www.wowhead.com/forever/tw/spell=9863) |

#### 野性痊癒（Wild Growth）

70938 三階皆由每跳 0.033 改為 0.066。DB2 每跳原始基準 40／60／97；插件用基準 × 7，提示列 336／493／769。此法術每跳遞減。衰減後的完整基礎量與有效係數【需遊戲實測】。 [野性痊癒熱修](https://www.wowhead.com/forever/news/restoration-druid-change-to-wild-growth-in-wow-forever-383851)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 野性痊癒 | 1 | 40 | 550 | 3 秒 | 6 秒 | — | 336／7 秒（提示） | 7 秒 | 0.066／跳，全程有效值【需遊戲實測】 | 336 | 係數已更新。插件總量 280；實際全程【需遊戲實測】。其餘一致。 | [Wowhead 台服 408120](https://www.wowhead.com/forever/tw/spell=408120) |
| 野性痊癒 | 2 | 50 | 755 | 3 秒 | 6 秒 | — | 493／7 秒（提示） | 7 秒 | 0.066／跳，全程有效值【需遊戲實測】 | 493 | 係數已更新。插件總量 420；實際全程【需遊戲實測】。其餘一致。 | [Wowhead 台服 1238214](https://www.wowhead.com/forever/tw/spell=1238214) |
| 野性痊癒 | 3 | 60 | 1050 | 3 秒 | 6 秒 | — | 769／7 秒（提示） | 7 秒 | 0.066／跳，全程有效值【需遊戲實測】 | 769 | 係數已更新。插件總量 679；實際全程【需遊戲實測】。其餘一致。 | [Wowhead 台服 1238215](https://www.wowhead.com/forever/tw/spell=1238215) |

### 牧師

#### 次級治療術（Lesser Heal）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 次級治療術 | 1 | 1 | 30 | 1.5 秒 | 0 秒 | 46–56 | — | — | 0.429 | 47–57 | 適用欄位一致 | [Wowhead 台服 2050](https://www.wowhead.com/forever/tw/spell=2050) |
| 次級治療術 | 2 | 4 | 45 | 2 秒 | 0 秒 | 86–102 | — | — | 0.571 | 89–106 | 適用欄位一致 | [Wowhead 台服 2052](https://www.wowhead.com/forever/tw/spell=2052) |
| 次級治療術 | 3 | 10 | 75 | 2.5 秒 | 0 秒 | 151–175 | — | — | 0.714 | 157–181 | 適用欄位一致 | [Wowhead 台服 2053](https://www.wowhead.com/forever/tw/spell=2053) |

#### 治療術（Heal）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 治療術 | 1 | 16 | 155 | 3 秒 | 0 秒 | 250–290 | — | — | 0.857 | 260–300 | 適用欄位一致 | [Wowhead 台服 2054](https://www.wowhead.com/forever/tw/spell=2054) |
| 治療術 | 2 | 22 | 205 | 3 秒 | 0 秒 | 350–400 | — | — | 0.857 | 364–415 | 適用欄位一致 | [Wowhead 台服 2055](https://www.wowhead.com/forever/tw/spell=2055) |
| 治療術 | 3 | 28 | 255 | 3 秒 | 0 秒 | 490–556 | — | — | 0.857 | 510–576 | 適用欄位一致 | [Wowhead 台服 6063](https://www.wowhead.com/forever/tw/spell=6063) |
| 治療術 | 4 | 34 | 305 | 3 秒 | 0 秒 | 611–691 | — | — | 0.857 | 634–713 | 適用欄位一致 | [Wowhead 台服 6064](https://www.wowhead.com/forever/tw/spell=6064) |

#### 快速治療（Flash Heal）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 快速治療 | 1 | 20 | 125 | 1.5 秒 | 0 秒 | 174–214 | — | — | 0.429 | 184–223 | 適用欄位一致 | [Wowhead 台服 2061](https://www.wowhead.com/forever/tw/spell=2061) |
| 快速治療 | 2 | 26 | 155 | 1.5 秒 | 0 秒 | 225–273 | — | — | 0.429 | 236–284 | 適用欄位一致 | [Wowhead 台服 9472](https://www.wowhead.com/forever/tw/spell=9472) |
| 快速治療 | 3 | 32 | 185 | 1.5 秒 | 0 秒 | 283–341 | — | — | 0.429 | 296–353 | 適用欄位一致 | [Wowhead 台服 9473](https://www.wowhead.com/forever/tw/spell=9473) |
| 快速治療 | 4 | 38 | 215 | 1.5 秒 | 0 秒 | 349–417 | — | — | 0.429 | 363–431 | 適用欄位一致 | [Wowhead 台服 9474](https://www.wowhead.com/forever/tw/spell=9474) |
| 快速治療 | 5 | 44 | 265 | 1.5 秒 | 0 秒 | 463–551 | — | — | 0.429 | 480–567 | 適用欄位一致 | [Wowhead 台服 10915](https://www.wowhead.com/forever/tw/spell=10915) |
| 快速治療 | 6 | 50 | 315 | 1.5 秒 | 0 秒 | 589–699 | — | — | 0.429 | 608–717 | 適用欄位一致 | [Wowhead 台服 10916](https://www.wowhead.com/forever/tw/spell=10916) |
| 快速治療 | 7 | 56 | 380 | 1.5 秒 | 0 秒 | 757–893 | — | — | 0.429 | 778–914 | 適用欄位一致 | [Wowhead 台服 10917](https://www.wowhead.com/forever/tw/spell=10917) |

#### 強效治療術（Greater Heal）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 強效治療術 | 1 | 40 | 370 | 3 秒 | 0 秒 | 794–894 | — | — | 0.857 | 819–920 | 適用欄位一致 | [Wowhead 台服 2060](https://www.wowhead.com/forever/tw/spell=2060) |
| 強效治療術 | 2 | 46 | 455 | 3 秒 | 0 秒 | 1036–1162 | — | — | 0.857 | 1065–1191 | 適用欄位一致 | [Wowhead 台服 10963](https://www.wowhead.com/forever/tw/spell=10963) |
| 強效治療術 | 3 | 52 | 545 | 3 秒 | 0 秒 | 1324–1482 | — | — | 0.857 | 1357–1515 | 適用欄位一致 | [Wowhead 台服 10964](https://www.wowhead.com/forever/tw/spell=10964) |
| 強效治療術 | 4 | 58 | 655 | 3 秒 | 0 秒 | 1685–1879 | — | — | 0.857 | 1722–1917 | 適用欄位一致 | [Wowhead 台服 10965](https://www.wowhead.com/forever/tw/spell=10965) |
| 強效治療術 | 5 | 60 | 710 | 3 秒 | 0 秒 | 1853–2067 | — | — | 0.857 | 1893–2108 | 適用欄位一致 | [Wowhead 台服 25314](https://www.wowhead.com/forever/tw/spell=25314) |

#### 恢復（Renew）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 恢復 | 1 | 8 | 30 | 瞬發 | 0 秒 | — | 45／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 45 | 適用欄位一致 | [Wowhead 台服 139](https://www.wowhead.com/forever/tw/spell=139) |
| 恢復 | 2 | 14 | 65 | 瞬發 | 0 秒 | — | 75／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 75 | 適用欄位一致 | [Wowhead 台服 6074](https://www.wowhead.com/forever/tw/spell=6074) |
| 恢復 | 3 | 20 | 105 | 瞬發 | 0 秒 | — | 125／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 125 | 適用欄位一致 | [Wowhead 台服 6075](https://www.wowhead.com/forever/tw/spell=6075) |
| 恢復 | 4 | 26 | 140 | 瞬發 | 0 秒 | — | 160／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 160 | 適用欄位一致 | [Wowhead 台服 6076](https://www.wowhead.com/forever/tw/spell=6076) |
| 恢復 | 5 | 32 | 170 | 瞬發 | 0 秒 | — | 205／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 205 | 適用欄位一致 | [Wowhead 台服 6077](https://www.wowhead.com/forever/tw/spell=6077) |
| 恢復 | 6 | 38 | 205 | 瞬發 | 0 秒 | — | 270／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 270 | 適用欄位一致 | [Wowhead 台服 6078](https://www.wowhead.com/forever/tw/spell=6078) |
| 恢復 | 7 | 44 | 250 | 瞬發 | 0 秒 | — | 370／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 370 | 適用欄位一致 | [Wowhead 台服 10927](https://www.wowhead.com/forever/tw/spell=10927) |
| 恢復 | 8 | 50 | 305 | 瞬發 | 0 秒 | — | 510／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 510 | 適用欄位一致 | [Wowhead 台服 10928](https://www.wowhead.com/forever/tw/spell=10928) |
| 恢復 | 9 | 56 | 365 | 瞬發 | 0 秒 | — | 670／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 670 | 適用欄位一致 | [Wowhead 台服 10929](https://www.wowhead.com/forever/tw/spell=10929) |
| 恢復 | 10 | 60 | 410 | 瞬發 | 0 秒 | — | 830／15 秒 | 15 秒 | 1（0.2/跳 × 5） | 830 | 適用欄位一致 | [Wowhead 台服 25315](https://www.wowhead.com/forever/tw/spell=25315) |

#### 真言術：盾（Power Word: Shield）

原生冷卻 4 秒，護盾存續 30 秒，同目標的虛弱靈魂 15 秒。插件以 15 秒模擬同目標循環。 [Wowhead 台服 6788](https://www.wowhead.com/forever/tw/spell=6788)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 真言術：盾 | 1 | 6 | 45 | 瞬發 | 4 秒，同目標 15 秒 | 44 吸收 | — | 30 秒（護盾） | 0.1 | 48 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 17](https://www.wowhead.com/forever/tw/spell=17) |
| 真言術：盾 | 2 | 12 | 80 | 瞬發 | 4 秒，同目標 15 秒 | 86 吸收 | — | 30 秒（護盾） | 0.1 | 92 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 592](https://www.wowhead.com/forever/tw/spell=592) |
| 真言術：盾 | 3 | 18 | 130 | 瞬發 | 4 秒，同目標 15 秒 | 154 吸收 | — | 30 秒（護盾） | 0.1 | 162 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 600](https://www.wowhead.com/forever/tw/spell=600) |
| 真言術：盾 | 4 | 24 | 175 | 瞬發 | 4 秒，同目標 15 秒 | 226 吸收 | — | 30 秒（護盾） | 0.1 | 236 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 3747](https://www.wowhead.com/forever/tw/spell=3747) |
| 真言術：盾 | 5 | 30 | 210 | 瞬發 | 4 秒，同目標 15 秒 | 291 吸收 | — | 30 秒（護盾） | 0.1 | 303 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 6065](https://www.wowhead.com/forever/tw/spell=6065) |
| 真言術：盾 | 6 | 36 | 250 | 瞬發 | 4 秒，同目標 15 秒 | 368 吸收 | — | 30 秒（護盾） | 0.1 | 381 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 6066](https://www.wowhead.com/forever/tw/spell=6066) |
| 真言術：盾 | 7 | 42 | 300 | 瞬發 | 4 秒，同目標 15 秒 | 470 吸收 | — | 30 秒（護盾） | 0.1 | 485 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 10898](https://www.wowhead.com/forever/tw/spell=10898) |
| 真言術：盾 | 8 | 48 | 355 | 瞬發 | 4 秒，同目標 15 秒 | 591 吸收 | — | 30 秒（護盾） | 0.1 | 608 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 10899](https://www.wowhead.com/forever/tw/spell=10899) |
| 真言術：盾 | 9 | 54 | 425 | 瞬發 | 4 秒，同目標 15 秒 | 749 吸收 | — | 30 秒（護盾） | 0.1 | 769 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 10900](https://www.wowhead.com/forever/tw/spell=10900) |
| 真言術：盾 | 10 | 60 | 500 | 瞬發 | 4 秒，同目標 15 秒 | 928 吸收 | — | 30 秒（護盾） | 0.1 | 950 | 基礎量等欄位一致。插件 cd 為同目標間隔。 | [Wowhead 台服 10901](https://www.wowhead.com/forever/tw/spell=10901) |

#### 治療禱言（Prayer of Healing）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 治療禱言 | 1 | 30 | 410 | 3 秒 | 0 秒 | 172–184／人 | — | — | 0.286 | 179–191 | 適用欄位一致 | [Wowhead 台服 596](https://www.wowhead.com/forever/tw/spell=596) |
| 治療禱言 | 2 | 40 | 560 | 3 秒 | 0 秒 | 257–273／人 | — | — | 0.286 | 266–282 | 適用欄位一致 | [Wowhead 台服 996](https://www.wowhead.com/forever/tw/spell=996) |
| 治療禱言 | 3 | 50 | 770 | 3 秒 | 0 秒 | 390–412／人 | — | — | 0.286 | 401–424 | 適用欄位一致 | [Wowhead 台服 10960](https://www.wowhead.com/forever/tw/spell=10960) |
| 治療禱言 | 4 | 60 | 1030 | 3 秒 | 0 秒 | 567–599／人 | — | — | 0.286 | 581–612 | 適用欄位一致 | [Wowhead 台服 10961](https://www.wowhead.com/forever/tw/spell=10961) |
| 治療禱言 | 5 | 60 | 1070 | 3 秒 | 0 秒 | 631–667／人 | — | — | 0.286 | 646–681 | 適用欄位一致 | [Wowhead 台服 25316](https://www.wowhead.com/forever/tw/spell=25316) |

#### 懺悟（Penance）

引導從施放當下開始，再每秒一跳，完整共 3 跳。每跳 0.190，完整 0.570。每跳基礎 126／200／268／425，台服提示 134／209／279／425。插件家族 ID 47540 未出現在 70938 法術表，現行還可按名稱辨識。

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 懺悟 | 1 | 30 | 150 | 引導 2 秒 | 12 秒 | 378 完整引導 | — | 2 秒（引導） | 0.57（0.19/跳 × 3） | 134 × 3 = 402 | 治療量不同，其餘適用欄位一致 | [Wowhead 台服 402174](https://www.wowhead.com/forever/tw/spell=402174) · [Wowhead 台服 402289](https://www.wowhead.com/forever/tw/spell=402289) · [Wowhead 台服 402277](https://www.wowhead.com/forever/tw/spell=402277) |
| 懺悟 | 2 | 40 | 220 | 引導 2 秒 | 12 秒 | 600 完整引導 | — | 2 秒（引導） | 0.57（0.19/跳 × 3） | 209 × 3 = 627 | 治療量不同，其餘適用欄位一致 | [Wowhead 台服 1240720](https://www.wowhead.com/forever/tw/spell=1240720) · [Wowhead 台服 1240723](https://www.wowhead.com/forever/tw/spell=1240723) · [Wowhead 台服 1240732](https://www.wowhead.com/forever/tw/spell=1240732) |
| 懺悟 | 3 | 50 | 270 | 引導 2 秒 | 12 秒 | 804 完整引導 | — | 2 秒（引導） | 0.57（0.19/跳 × 3） | 279 × 3 = 837 | 治療量不同，其餘適用欄位一致。插件量與提示一致 | [Wowhead 台服 1240721](https://www.wowhead.com/forever/tw/spell=1240721) · [Wowhead 台服 1240724](https://www.wowhead.com/forever/tw/spell=1240724) · [Wowhead 台服 1240733](https://www.wowhead.com/forever/tw/spell=1240733) |
| 懺悟 | 4 | 60 | 385 | 引導 2 秒 | 12 秒 | 1275 完整引導 | — | 2 秒（引導） | 0.57（0.19/跳 × 3） | 425 × 3 = 1275 | 適用欄位一致 | [Wowhead 台服 1316995](https://www.wowhead.com/forever/tw/spell=1316995) · [Wowhead 台服 1316991](https://www.wowhead.com/forever/tw/spell=1316991) · [Wowhead 台服 1316992](https://www.wowhead.com/forever/tw/spell=1316992) |

#### 癒合禱言（Prayer of Mending）

治療量為單次觸發，最多 5 次。光環每跳後重計 30 秒，插件沒有把光環存續列入 dur。

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 癒合禱言 | 1 | 40 | 210 | 瞬發 | 10 秒 | 172／次 | — | 30 秒（每跳後光環） | 0.429 | 172 | 適用欄位一致 | [Wowhead 台服 401859](https://www.wowhead.com/forever/tw/spell=401859) |
| 癒合禱言 | 2 | 50 | 305 | 瞬發 | 10 秒 | 298／次 | — | 30 秒（每跳後光環） | 0.429 | 298 | 適用欄位一致 | [Wowhead 台服 1240826](https://www.wowhead.com/forever/tw/spell=1240826) |
| 癒合禱言 | 3 | 60 | 390 | 瞬發 | 10 秒 | 413／次 | — | 30 秒（每跳後光環） | 0.429 | 413 | 適用欄位一致 | [Wowhead 台服 1240827](https://www.wowhead.com/forever/tw/spell=1240827) |

#### 神聖新星（治療）（Holy Nova）

治療量是每位隊員。法力、施法、冷卻讀主 ID，治療分量讀獨立治療效果 ID。

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 神聖新星（治療） | 1 | 20 | 185 | 瞬發 | 0 秒 | 47–55／人 | — | — | 0.107 | 50–57 | 治療量不同，其餘適用欄位一致。插件量與提示一致 | [Wowhead 台服 15237](https://www.wowhead.com/forever/tw/spell=15237) · [Wowhead 台服 23455](https://www.wowhead.com/forever/tw/spell=23455) |
| 神聖新星（治療） | 2 | 28 | 290 | 瞬發 | 0 秒 | 77–87／人 | — | — | 0.107 | 80–90 | 治療量不同，其餘適用欄位一致。插件量與提示一致 | [Wowhead 台服 15430](https://www.wowhead.com/forever/tw/spell=15430) · [Wowhead 台服 23458](https://www.wowhead.com/forever/tw/spell=23458) |
| 神聖新星（治療） | 3 | 36 | 400 | 瞬發 | 0 秒 | 108–124／人 | — | — | 0.107 | 112–128 | 治療量不同，其餘適用欄位一致 | [Wowhead 台服 15431](https://www.wowhead.com/forever/tw/spell=15431) · [Wowhead 台服 23459](https://www.wowhead.com/forever/tw/spell=23459) |
| 神聖新星（治療） | 4 | 44 | 520 | 瞬發 | 0 秒 | 147–171／人 | — | — | 0.107 | 151–175 | 治療量不同，其餘適用欄位一致。插件量與提示一致 | [Wowhead 台服 27799](https://www.wowhead.com/forever/tw/spell=27799) · [Wowhead 台服 27803](https://www.wowhead.com/forever/tw/spell=27803) |
| 神聖新星（治療） | 5 | 52 | 635 | 瞬發 | 0 秒 | 221–255／人 | — | — | 0.107 | 226–260 | 治療量不同，其餘適用欄位一致 | [Wowhead 台服 27800](https://www.wowhead.com/forever/tw/spell=27800) · [Wowhead 台服 27804](https://www.wowhead.com/forever/tw/spell=27804) |
| 神聖新星（治療） | 6 | 60 | 750 | 瞬發 | 0 秒 | 288–334／人 | — | — | 0.107 | 294–339 | 適用欄位一致 | [Wowhead 台服 27801](https://www.wowhead.com/forever/tw/spell=27801) · [Wowhead 台服 27805](https://www.wowhead.com/forever/tw/spell=27805) |

### 薩滿

#### 治療波（Healing Wave）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 治療波 | 1 | 1 | 25 | 1.5 秒 | 0 秒 | 34–44 | — | — | 0.429 | 37–47 | 適用欄位一致 | [Wowhead 台服 331](https://www.wowhead.com/forever/tw/spell=331) |
| 治療波 | 2 | 6 | 45 | 2 秒 | 0 秒 | 64–78 | — | — | 0.571 | 69–83 | 適用欄位一致 | [Wowhead 台服 332](https://www.wowhead.com/forever/tw/spell=332) |
| 治療波 | 3 | 12 | 80 | 2.5 秒 | 0 秒 | 119–143 | — | — | 0.714 | 127–150 | 適用欄位一致 | [Wowhead 台服 547](https://www.wowhead.com/forever/tw/spell=547) |
| 治療波 | 4 | 18 | 155 | 3 秒 | 0 秒 | 235–277 | — | — | 0.857 | 246–289 | 適用欄位一致 | [Wowhead 台服 913](https://www.wowhead.com/forever/tw/spell=913) |
| 治療波 | 5 | 24 | 200 | 3 秒 | 0 秒 | 315–369 | — | — | 0.857 | 329–382 | 適用欄位一致 | [Wowhead 台服 939](https://www.wowhead.com/forever/tw/spell=939) |
| 治療波 | 6 | 32 | 265 | 3 秒 | 0 秒 | 448–520 | — | — | 0.857 | 465–536 | 適用欄位一致 | [Wowhead 台服 959](https://www.wowhead.com/forever/tw/spell=959) |
| 治療波 | 7 | 40 | 340 | 3 秒 | 0 秒 | 636–734 | — | — | 0.857 | 656–753 | 適用欄位一致 | [Wowhead 台服 8005](https://www.wowhead.com/forever/tw/spell=8005) |
| 治療波 | 8 | 48 | 440 | 3 秒 | 0 秒 | 905–1039 | — | — | 0.857 | 929–1062 | 適用欄位一致 | [Wowhead 台服 10395](https://www.wowhead.com/forever/tw/spell=10395) |
| 治療波 | 9 | 56 | 560 | 3 秒 | 0 秒 | 1255–1433 | — | — | 0.857 | 1282–1461 | 適用欄位一致 | [Wowhead 台服 10396](https://www.wowhead.com/forever/tw/spell=10396) |
| 治療波 | 10 | 60 | 620 | 3 秒 | 0 秒 | 1508–1722 | — | — | 0.857 | 1535–1750 | 適用欄位一致 | [Wowhead 台服 25357](https://www.wowhead.com/forever/tw/spell=25357) |

#### 次級治療波（Lesser Healing Wave）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 次級治療波 | 1 | 20 | 105 | 1.5 秒 | 0 秒 | 142–164 | — | — | 0.429 | 151–172 | 適用欄位一致 | [Wowhead 台服 8004](https://www.wowhead.com/forever/tw/spell=8004) |
| 次級治療波 | 2 | 28 | 145 | 1.5 秒 | 0 秒 | 210–238 | — | — | 0.429 | 220–249 | 適用欄位一致 | [Wowhead 台服 8008](https://www.wowhead.com/forever/tw/spell=8008) |
| 次級治療波 | 3 | 36 | 185 | 1.5 秒 | 0 秒 | 285–323 | — | — | 0.429 | 298–335 | 適用欄位一致 | [Wowhead 台服 8010](https://www.wowhead.com/forever/tw/spell=8010) |
| 次級治療波 | 4 | 44 | 235 | 1.5 秒 | 0 秒 | 401–451 | — | — | 0.429 | 416–466 | 適用欄位一致 | [Wowhead 台服 10466](https://www.wowhead.com/forever/tw/spell=10466) |
| 次級治療波 | 5 | 52 | 305 | 1.5 秒 | 0 秒 | 574–642 | — | — | 0.429 | 592–660 | 適用欄位一致 | [Wowhead 台服 10467](https://www.wowhead.com/forever/tw/spell=10467) |
| 次級治療波 | 6 | 60 | 380 | 1.5 秒 | 0 秒 | 775–865 | — | — | 0.429 | 796–886 | 適用欄位一致 | [Wowhead 台服 10468](https://www.wowhead.com/forever/tw/spell=10468) |

#### 治療鍊（Chain Heal）

治療量是第一目標。後續每跳是前一跳的 50%，最多 3 人。激流提供的 25% 屬情境加成。

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 治療鍊 | 1 | 40 | 260 | 2.5 秒 | 0 秒 | 233–269 第一目標 | — | — | 0.714 | 246–281 | 適用欄位一致 | [Wowhead 台服 1064](https://www.wowhead.com/forever/tw/spell=1064) |
| 治療鍊 | 2 | 46 | 315 | 2.5 秒 | 0 秒 | 312–358 第一目標 | — | — | 0.714 | 326–372 | 適用欄位一致 | [Wowhead 台服 10622](https://www.wowhead.com/forever/tw/spell=10622) |
| 治療鍊 | 3 | 54 | 405 | 2.5 秒 | 0 秒 | 458–522 第一目標 | — | — | 0.714 | 474–539 | 適用欄位一致 | [Wowhead 台服 10623](https://www.wowhead.com/forever/tw/spell=10623) |

#### 激流（Riptide）

目前僅 HoT。3 階每跳原始值 161，合計 805。台服提示量 953 含等級相關數值。週期係數每跳 0.100。 [暴雪開發紀錄](https://us.forums.blizzard.com/en/wow/t/wow-forever-beta-development-notes-%E2%80%93-updated-november-2/2360696/9)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 激流 | 1 | 40 | 150 | 瞬發 | 12 秒 | — | 445／15 秒 | 15 秒 | 0.5（0.1/跳 × 5） | 445 | 適用欄位一致 | [Wowhead 台服 408521](https://www.wowhead.com/forever/tw/spell=408521) |
| 激流 | 2 | 50 | 180 | 瞬發 | 12 秒 | — | 575／15 秒 | 15 秒 | 0.5（0.1/跳 × 5） | 575 | 適用欄位一致 | [Wowhead 台服 1239242](https://www.wowhead.com/forever/tw/spell=1239242) |
| 激流 | 3 | 60 | 230 | 瞬發 | 12 秒 | — | 805／15 秒 | 15 秒 | 0.5（0.1/跳 × 5） | 953 | 適用欄位一致 | [Wowhead 台服 1239243](https://www.wowhead.com/forever/tw/spell=1239243) |

### 聖騎士

#### 聖光術（Holy Light）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 聖光術 | 1 | 1 | 35 | 2.5 秒 | 0 秒 | 39–47 | — | — | 0.714 | 42–50 | 適用欄位一致 | [Wowhead 台服 635](https://www.wowhead.com/forever/tw/spell=635) |
| 聖光術 | 2 | 6 | 60 | 2.5 秒 | 0 秒 | 76–90 | — | — | 0.714 | 82–96 | 適用欄位一致 | [Wowhead 台服 639](https://www.wowhead.com/forever/tw/spell=639) |
| 聖光術 | 3 | 14 | 110 | 2.5 秒 | 0 秒 | 142–168 | — | — | 0.714 | 151–176 | 適用欄位一致 | [Wowhead 台服 647](https://www.wowhead.com/forever/tw/spell=647) |
| 聖光術 | 4 | 22 | 190 | 2.5 秒 | 0 秒 | 267–307 | — | — | 0.714 | 279–319 | 適用欄位一致 | [Wowhead 台服 1026](https://www.wowhead.com/forever/tw/spell=1026) |
| 聖光術 | 5 | 30 | 275 | 2.5 秒 | 0 秒 | 425–479 | — | — | 0.714 | 441–494 | 適用欄位一致 | [Wowhead 台服 1042](https://www.wowhead.com/forever/tw/spell=1042) |
| 聖光術 | 6 | 38 | 365 | 2.5 秒 | 0 秒 | 610–682 | — | — | 0.714 | 629–701 | 適用欄位一致 | [Wowhead 台服 3472](https://www.wowhead.com/forever/tw/spell=3472) |
| 聖光術 | 7 | 46 | 465 | 2.5 秒 | 0 秒 | 850–948 | — | — | 0.714 | 873–971 | 適用欄位一致 | [Wowhead 台服 10328](https://www.wowhead.com/forever/tw/spell=10328) |
| 聖光術 | 8 | 54 | 580 | 2.5 秒 | 0 秒 | 1151–1283 | — | — | 0.714 | 1177–1309 | 適用欄位一致 | [Wowhead 台服 10329](https://www.wowhead.com/forever/tw/spell=10329) |
| 聖光術 | 9 | 60 | 660 | 2.5 秒 | 0 秒 | 1495–1665 | — | — | 0.714 | 1524–1694 | 適用欄位一致 | [Wowhead 台服 25292](https://www.wowhead.com/forever/tw/spell=25292) |

#### 聖光閃現（Flash of Light）

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 聖光閃現 | 1 | 20 | 35 | 1.5 秒 | 0 秒 | 43–49 | — | — | 0.429 | 48–54 | 適用欄位一致 | [Wowhead 台服 19750](https://www.wowhead.com/forever/tw/spell=19750) |
| 聖光閃現 | 2 | 26 | 50 | 1.5 秒 | 0 秒 | 62–70 | — | — | 0.429 | 68–77 | 適用欄位一致 | [Wowhead 台服 19939](https://www.wowhead.com/forever/tw/spell=19939) |
| 聖光閃現 | 3 | 34 | 70 | 1.5 秒 | 0 秒 | 95–107 | — | — | 0.429 | 103–115 | 適用欄位一致 | [Wowhead 台服 19940](https://www.wowhead.com/forever/tw/spell=19940) |
| 聖光閃現 | 4 | 42 | 90 | 1.5 秒 | 0 秒 | 142–160 | — | — | 0.429 | 152–169 | 適用欄位一致 | [Wowhead 台服 19941](https://www.wowhead.com/forever/tw/spell=19941) |
| 聖光閃現 | 5 | 50 | 115 | 1.5 秒 | 0 秒 | 210–236 | — | — | 0.429 | 221–247 | 適用欄位一致 | [Wowhead 台服 19942](https://www.wowhead.com/forever/tw/spell=19942) |
| 聖光閃現 | 6 | 58 | 140 | 1.5 秒 | 0 秒 | 286–320 | — | — | 0.429 | 299–333 | 適用欄位一致 | [Wowhead 台服 19943](https://www.wowhead.com/forever/tw/spell=19943) |

#### 神聖震擊（Holy Shock）

永恆 1 階是 1311606。插件家族的 20473 是永恆 2 階。階級與係數用玩家可施放的主法術和其治療子效果核對。

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 神聖震擊 | 1 | 30 | 160 | 瞬發 | 10 秒 | 110–118 | — | — | 0.429 | 110–118 | 適用欄位一致 | [Wowhead 台服 1311606](https://www.wowhead.com/forever/tw/spell=1311606) · [Wowhead 台服 1311605](https://www.wowhead.com/forever/tw/spell=1311605) |
| 神聖震擊 | 2 | 40 | 225 | 瞬發 | 10 秒 | 150–162 | — | — | 0.429 | 150–162 | 適用欄位一致 | [Wowhead 台服 20473](https://www.wowhead.com/forever/tw/spell=20473) · [Wowhead 台服 25914](https://www.wowhead.com/forever/tw/spell=25914) |
| 神聖震擊 | 3 | 48 | 275 | 瞬發 | 10 秒 | 221–239 | — | — | 0.429 | 221–239 | 適用欄位一致 | [Wowhead 台服 20929](https://www.wowhead.com/forever/tw/spell=20929) · [Wowhead 台服 25913](https://www.wowhead.com/forever/tw/spell=25913) |
| 神聖震擊 | 4 | 56 | 325 | 瞬發 | 10 秒 | 307–333 | — | — | 0.429 | 307–333 | 適用欄位一致 | [Wowhead 台服 20930](https://www.wowhead.com/forever/tw/spell=20930) · [Wowhead 台服 25903](https://www.wowhead.com/forever/tw/spell=25903) |

#### 聖光守望→震擊（Light's Vigil）

台服正式名為聖光戒備。列出的基礎量是戒備觸發、每位隊員所得的額外治療。神聖震擊另計法力與一次公共冷卻，對標記目標的這次震擊不觸發震擊冷卻。40 級用震擊 2 階時共 955 法力，50 級用震擊 3 階時共 1,275 法力，皆約占 3 秒。標記持續 30 秒，插件 dur 留空。 [Wowhead 台服 20473](https://www.wowhead.com/forever/tw/spell=20473) · [Wowhead 台服 20929](https://www.wowhead.com/forever/tw/spell=20929)

| 技能 | 階 | 學習等級 | 法力 | 施法 | 冷卻 | 基礎治療量（最小–最大） | HoT 總量／秒數 | 持續 dur | 係數 coeff | Wowhead 台服提示量 | 插件現值對照 | 來源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 聖光戒備→震擊 | 1 | 40 | 730 | 1.5 秒 | 6 秒 | 315–333／人 | — | 30 秒（標記） | 0.143 | 326–344 | 係數、治療量不同，其餘適用欄位一致 | [Wowhead 台服 1310911](https://www.wowhead.com/forever/tw/spell=1310911) · [Wowhead 台服 1310912](https://www.wowhead.com/forever/tw/spell=1310912) |
| 聖光戒備→震擊 | 2 | 50 | 1000 | 1.5 秒 | 6 秒 | 473–501／人 | — | 30 秒（標記） | 0.143 | 487–514 | 係數、治療量不同，其餘適用欄位一致 | [Wowhead 台服 1311590](https://www.wowhead.com/forever/tw/spell=1311590) · [Wowhead 台服 1311591](https://www.wowhead.com/forever/tw/spell=1311591) |
| 聖光戒備→震擊 | 3 | 60 | 1340 | 1.5 秒 | 6 秒 | 684–724／人 | — | 30 秒（標記） | 0.143 | 700–740 | 係數不同，其餘適用欄位一致 | [Wowhead 台服 1311595](https://www.wowhead.com/forever/tw/spell=1311595) · [Wowhead 台服 1311596](https://www.wowhead.com/forever/tw/spell=1311596) |

## 主要技能的 Classic Era 對照

| 技能 | 階 | Classic Era 法力 | Classic Era 直接量／HoT（提示） | 永恆法力 | 永恆直接量／HoT（提示） | 來源 |
| --- | --- | --- | --- | --- | --- | --- |
| 癒合（不含HoT） | 1 | 120 | 93–107 ＋ 98/21 秒 | 70 | 89–103 ＋ 91/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 2 | 205 | 176–201 ＋ 175/21 秒 | 125 | 165–188 ＋ 154/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 3 | 280 | 255–290 ＋ 259/21 秒 | 170 | 235–266 ＋ 224/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 4 | 350 | 336–378 ＋ 343/21 秒 | 210 | 310–348 ＋ 294/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 5 | 420 | 425–478 ＋ 427/21 秒 | 250 | 391–438 ＋ 364/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 6 | 510 | 534–599 ＋ 546/21 秒 | 305 | 498–557 ＋ 476/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 7 | 615 | 672–751 ＋ 686/21 秒 | 370 | 635–708 ＋ 616/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 8 | 740 | 839–935 ＋ 861/21 秒 | 445 | 801–893 ＋ 791/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 癒合（不含HoT） | 9 | 880 | 1003–1119 ＋ 1064/21 秒 | 525 | 999–1111 ＋ 994/21秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/regrowth) |
| 治療之觸 | 11 | 800 | 2267–2677 | 840 | 2175–2562 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/healing-touch) |
| 回春術 | 11 | 360 | 888/12 秒 | 360 | 776/12 秒 | [Wowhead 版本差異](https://www.wowhead.com/forever/changes/spellbook/druid/rejuvenation) |

經典法力另以 [SpellPower](https://wago.tools/db2/SpellPower/csv?build=1.15.9.69722&locale=enUS) 交叉核對。
