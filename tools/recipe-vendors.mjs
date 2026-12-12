// 衝級和佇列會跟商人買的東西（材料、配方／圖樣）：從 QuestieDB（Forever）查哪些商人賣、在哪裡，產生 addon/ShengProfession/RecipeVendors.lua
// 用法：node tools/recipe-vendors.mjs（讀練等插件 repo 的 QuestieDB 讀取器與遊戲裡裝的 QuestieDB）
import fs from 'fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const reader = resolve(process.env.SLV_ROOT || 'F:/Codex/slv-1125', 'tools/questiedb.mjs');
const { openQuestieDB } = await import(pathToFileURL(reader).href);

const lua = fs.readFileSync(new URL('../addon/ShengProfession/Data.lua', import.meta.url), 'utf8');
const vendorSold = [...lua.match(/^ {2}vendor = \{(.*)\},$/m)[1].matchAll(/\[(\d+)\]/g)].map(m => +m[1]);

// 副本裡的商人 QuestieDB 沒有座標：記副本入口，第 7 欄放副本的區域 ID（插件用它顯示副本名）
const DUNGEONS = { 2557: { map: 1444, x: 59.2, y: 45.1 } }; // 厄運之槌（QuestieDB support/Forever/Zones/dungeons.lua 的入口）

const db = openQuestieDB();
const q = s => JSON.stringify(s);
const lines = [];
const missing = [];
for (const id of vendorSold.sort((a, b) => a - b)) {
  const at = (db.field('Item', id, 14) || []).flatMap(nid => {
    const n = db.npc(nid), side = db.field('Npc', nid, 13), zone = db.field('Npc', nid, 9);
    const s = n?.spawns[0] || DUNGEONS[zone];
    if (!n || !s || !side) return [];
    return [`{ ${q(side)}, ${q(n.zhTW || n.en)}, ${q(n.en)}, ${s.map}, ${s.x}, ${s.y}${n.spawns.length ? '' : `, ${zone}`} }`];
  });
  if (!at.length) { missing.push(`${id} ${db.field('Item', id, 1)}`); continue; }
  lines.push(`  [${id}] = { ${at.join(', ')} }, -- ${db.field('Item', id, 1)}`);
}
fs.writeFileSync(new URL('../addon/ShengProfession/RecipeVendors.lua', import.meta.url),
  `-- 由 tools/recipe-vendors.mjs 從 QuestieDB（WoW Forever）產生，請勿手改。\n` +
  `-- [物品] = { { 陣營（A/H/AH）, 名字, 英文名字, uiMapID, x, y（0–100）, 副本區域 ID（座標是入口）}, ... }：賣這個東西的商人\n` +
  `ShengProfession_RecipeVendors = {\n${lines.join('\n')}\n}\n`);
console.log(`${lines.length} 個物品有商人位置；沒有：${missing.join('、') || '無'}`);
