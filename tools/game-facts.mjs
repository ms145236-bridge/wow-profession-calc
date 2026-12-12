// 原站資料裡沒有或寫錯的事實：每次產量、商人單價、買不到的圖樣。build.mjs（重抓）和 apply-hotfix.mjs（沒有 raw.json）共用
import fs from 'fs';

// 產量以遊戲檔的配方表（Recipes.lua）為準：{ '專業:產物': { min, avg } }
const lua = fs.readFileSync(new URL('../addon/ShengProfession/Recipes.lua', import.meta.url), 'utf8');
const range = new Map([...lua.matchAll(/^ {2}\[(\d+)\] = \{ (\d+), (\d+) \},/gm)].map(m => [m[1], { min: +m[2], avg: (+m[2] + +m[3]) / 2 }]));
const made = new Map();
for (const [, spell, prof, item, n] of lua.matchAll(/^ {2}\[(\d+)\] = \{ "([^"]+)", (\d+), (\d+),/gm)) {
  if (item === '0') continue;
  const key = `${prof}:${item}`, y = range.get(spell) || { min: +n, avg: +n }, old = made.get(key);
  if (old && (old.min !== y.min || old.avg !== y.avg)) made.set(key, { min: Math.min(old.min, y.min), avg: Math.min(old.avg, y.avg) });
  else made.set(key, y);
}

// 商人賣的東西原站只有「一份」的價錢，這幾樣一份是 5 個（ItemSparse 的 BuyPrice ÷ VendorStackCount，1.60.1.71346）
const VENDOR_UNIT = { 159: 5, 2678: 2, 3371: 4, 3372: 40, 4536: 5, 8925: 500 };
// 原站寫「商人」，實際是任務給的拾取綁定圖樣：21737 煙花束發射器＝新年慶典任務 8882（法莉爾·星歌，先祖之幣 ×5）
const FESTIVAL_RECIPES = [21737];
export const needsFestival = v => FESTIVAL_RECIPES.some(id => v.recipes[id]);

// yields：保守產量（購物清單用），不是 1 才寫；avg：有浮動的平均產量（估價用）
export function yieldsOf(prof, steps) {
  const yields = {}, avg = {};
  for (const id of [...new Set(steps.filter(s => s.k === 'i').map(s => s.id))]) {
    const y = made.get(`${prof}:${id}`);
    if (!y) throw new Error(`配方表沒有 ${prof} ${id}`);
    if (y.min !== 1) yields[id] = y.min;
    if (y.avg !== y.min) avg[id] = y.avg;
  }
  return { yields, ...(Object.keys(avg).length && { avg }) };
}

// 套到整份資料；預設路線碰到節慶圖樣時改用「圖樣最多能跟商人買」的那條
export function applyFacts(D) {
  for (const [id, p] of Object.entries(VENDOR_UNIT)) if (D.vendor[id] != null) D.vendor[id] = p;
  for (const id of FESTIVAL_RECIPES) delete D.vendor[id];
  for (const [prof, vs] of Object.entries(D.variants)) {
    for (const v of vs) {
      delete v.avg;
      Object.assign(v, yieldsOf(prof, v.steps));
      for (const id of FESTIVAL_RECIPES) for (const i of v.recipes[id] || []) v.steps[i].src = '春节任务';
    }
    if (!needsFestival(vs[D.defaultVariant[prof]])) continue;
    const noVendor = v => Object.keys(v.recipes).filter(id => D.vendor[id] == null).length;
    D.defaultVariant[prof] = vs.map((v, i) => i).filter(i => !needsFestival(vs[i])).sort((a, b) => noVendor(vs[a]) - noVendor(vs[b]) || a - b)[0];
  }
}
