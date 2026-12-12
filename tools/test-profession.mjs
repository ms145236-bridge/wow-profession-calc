// 阿聖專業幫手：衝級路線資料與計算測試
// 172 套方案逐步對配方表（材料、產量），跑各種技能範圍檢查購物清單收支、回收估值，並比對網頁 calc.js 和插件 Core.lua 算出來一樣。
// 用法：node tools/test-profession.mjs（要有 Lua 5.1：PATH 裡的 lua5.1，或用環境變數 LUA 指定）
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html');
const D = JSON.parse(html.match(/const DATA = (\{.*?\});\n/s)[1]);
const { calcRoute } = createRequire(import.meta.url)('./calc.js');
const cases = [];
const test = (name, fn) => cases.push([name, fn]);

// ── 配方表 ──
const lua = read('addon/ShengProfession/Recipes.lua');
const range = Object.fromEntries([...lua.matchAll(/^ {2}\[(\d+)\] = \{ (\d+), (\d+) \},/gm)].map(m => [m[1], [+m[2], +m[3]]]));
const recipes = new Map(); // 專業:i|s:id → [{ min, avg, mats }]
const matKey = mats => mats.map(([id, n]) => `${id}x${n.toFixed(6)}`).sort().join(',');
for (const [, spell, prof, item, n, rest] of lua.matchAll(/^ {2}\[(\d+)\] = \{ "([^"]+)", (\d+), (\d+), (.*) \},/gm)) {
  const a = rest.split(', ').map(Number), [min, max] = range[spell] || [+n, +n];
  const rec = { min, avg: (min + max) / 2, mats: matKey(a.flatMap((id, i) => i % 2 ? [] : [[id, a[i + 1]]])) };
  for (const key of [`${prof}:s:${spell}`, ...(item === '0' ? [] : [`${prof}:i:${item}`])]) recipes.set(key, [...(recipes.get(key) || []), rec]);
}
const plans = Object.entries(D.variants).flatMap(([prof, vs]) => vs.map((v, i) => ({ prof, n: i + 1, v, name: `${prof} 方案 ${i + 1}` })));
const yieldOf = (v, id) => v.yields[id] || 1;
const avgOf = (v, id) => v.avg?.[id] || yieldOf(v, id);
// 假拍賣價（和 test-profession.lua 一樣）；vendor 模式＝沒裝 Auctionator，只有商人價
const priceOf = mode => id => D.vendor[id] ?? (mode === 'ah' ? +id % 977 + 3 : null);

test('172 套方案、2,756 步：材料和產量都等於配方表', () => {
  assert.equal(plans.length, 172);
  assert.equal(plans.reduce((a, p) => a + p.v.steps.length, 0), 2756);
  for (const { prof, v, name } of plans) v.steps.forEach((s, i) => {
    const at = `${name} 第 ${i + 1} 步 ${s.k}:${s.id}`, recs = recipes.get(`${prof}:${s.k}:${s.id}`);
    assert.ok(recs, `${at} 配方表沒有`);
    const mats = matKey(s.m.map(([id, q]) => [id, q / s.c]));
    const rec = recs.find(r => r.mats === mats);
    assert.ok(rec, `${at} 材料 ${mats} ≠ ${recs[0].mats}`);
    if (s.k === 'i') { assert.equal(yieldOf(v, s.id), rec.min, `${at} 保守產量`); assert.equal(avgOf(v, s.id), rec.avg, `${at} 平均產量`); }
  });
});

const grid = [[1, 300], [150, 175], [286, 300], [75, 150], [100, 220], [137, 263], [225, 300]];
const jobs = plans.flatMap(p => grid.flatMap(([S, T]) => ['ah', 'vendor'].map(mode => ({ ...p, S, T, mode }))));
const calc = j => calcRoute(j.v, j.S, j.T, { price: priceOf(j.mode) });
// 照步驟順序做一遍：每樣東西做了多少、用了多少、最缺的時候缺多少（不算買的）
function walk(v, r) {
  const made = {}, avg = {}, used = {}, short = {};
  v.steps.forEach((s, i) => {
    const n = r.stepCrafts[i] + r.extraCrafts[i];
    if (!n) return;
    for (const [id, q] of s.m) { used[id] = (used[id] || 0) + n * q / s.c; short[id] = Math.max(short[id] || 0, used[id] - (made[id] || 0)); }
    if (s.k === 'i') { made[s.id] = (made[s.id] || 0) + n * yieldOf(v, s.id); avg[s.id] = (avg[s.id] || 0) + n * avgOf(v, s.id); }
  });
  return { made, avg, used, short };
}
const MOTE = 247786; // 魔法微粒：附魔 1 點就能做，符文銅棒排在它前面一步，先做幾次微粒就有

test('購物清單收支：每一步都夠用，前面做得出來的不會叫人買', () => {
  for (const j of jobs) {
    const r = calc(j), { made, short } = walk(j.v, r), at = `${j.name} ${j.S}–${j.T} ${j.mode}`;
    const buy = Object.fromEntries(r.list.filter(x => x.kind === 'mat').map(x => [x.id, x.qty]));
    for (const id in short) {
      if (+id === MOTE && j.mode === 'vendor') continue;
      assert.ok((buy[id] || 0) >= short[id] - 1e-6 || (j.mode === 'vendor' && D.vendor[id] == null && made[id]), `${at} ${id} 缺 ${short[id]}，只買 ${buy[id] || 0}`);
    }
    for (const id in buy) assert.ok(buy[id] < (short[id] || 0) + 1, `${at} ${id} 買 ${buy[id]}，最多只缺 ${short[id]}`);
  }
});

test('鍊金方案 4，150–175：18 次火焰之油做 36 瓶，用 30 瓶，不買', () => {
  const v = D.variants.alchemy[3], r = calcRoute(v, 150, 175, { price: priceOf('ah') }), w = walk(v, r);
  assert.deepEqual([r.stepCrafts[5], w.made[6371], w.used[6371]], [18, 36, 30]);
  assert.equal(r.list.find(x => x.id === 6371), undefined);
});

// ── 插件 ──
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sprof-'));
const file = path.join(dir, 'jobs.txt');
fs.writeFileSync(file, jobs.map(j => `${j.prof} ${j.n} ${j.S} ${j.T} ${j.mode}`).join('\n') + '\n');
const run = spawnSync(process.env.LUA || 'lua5.1', [path.join(root, 'tools/test-profession.lua'), root.replace(/\\/g, '/'), file.replace(/\\/g, '/')],
  { encoding: 'utf8', maxBuffer: 1 << 28, shell: process.platform === 'win32' });
fs.rmSync(dir, { recursive: true });
if (run.status !== 0) throw new Error(`Lua 執行失敗：${run.error || run.stderr}`);
const out = run.stdout.trim().split(/\r?\n/).map(l => l.split('|'));
const rows = out.filter(l => l[0] === 'R');

test('網頁和插件：同樣的範圍算出一樣的次數、清單、花費', () => {
  assert.equal(rows.length, jobs.length);
  jobs.forEach((j, i) => {
    const r = calc(j), at = `${j.name} ${j.S}–${j.T} ${j.mode}`;
    assert.equal(rows[i][1], r.list.filter(x => x.qty > 0).map(x => `${x.kind}:${x.id}:${x.qty}`).sort().join(','), `${at} 清單`);
    assert.equal(rows[i][2], r.stepCrafts.join(','), `${at} 次數`);
    assert.equal(rows[i][3], r.extraCrafts.join(','), `${at} 多做`);
    assert.ok(Math.abs(rows[i][4] - r.total) < 1e-3, `${at} 花費 ${rows[i][4]} ≠ ${r.total}`);
  });
});

test('網頁內嵌的 calc.js、Data.lua 的路線都是最新的', () => {
  const tpl = read('tools/template.html').split('/*CALC*/'), body = read('tools/calc.js').replace(/if \(typeof module.*/, '');
  assert.equal(html, tpl[0].replace('/*DATA*/null', () => JSON.stringify(D)) + body + tpl[1]);
});

test('回收估值：平均產量 − 後面用掉的（先買來用的不佔），乘單價 × 0.95', () => {
  jobs.forEach((j, i) => {
    const r = calc(j), { avg, used } = walk(j.v, r), price = priceOf(j.mode);
    const bought = Object.fromEntries(r.list.filter(x => x.kind === 'mat').map(x => [x.id, x.qty]));
    const want = Object.entries(avg).reduce((a, [id, n]) => a + (D.vendor[id] != null ? 0
      : (price(id) ?? 0) * Math.min(n, Math.max(0, n + (bought[id] || 0) - (used[id] || 0))) * 0.95), 0);
    assert.ok(Math.abs(rows[i][5] - want) < 0.01, `${j.name} ${j.S}–${j.T} ${j.mode} 回收 ${rows[i][5]} ≠ ${want}`);
    assert.ok(Math.abs(rows[i][5] - rows[i][6]) < 0.01, `${j.name} 每步回本加起來 ≠ 總計`);
  });
});

test('工程方案 1，286–300：14 次瑟銀彈算 2,800 發，照每發的單價', () => {
  const i = jobs.findIndex(j => j.prof === 'engineering' && j.n === 1 && j.S === 286 && j.mode === 'ah');
  const r = calc(jobs[i]);
  assert.equal(r.stepCrafts.at(-1), 14);
  assert.equal(walk(jobs[i].v, r).avg[15997], 2800);
  assert.ok(Math.abs(rows[i][5] - 2800 * (15997 % 977 + 3) * 0.95) < 0.01);
});

test('自己做比較便宜：配方表的產量、材料和 Recipes.lua 一樣', () => {
  for (const [, prof, id, min, avg, mats] of out.filter(l => l[0] === 'C'))
    assert.ok(recipes.get(`${prof}:i:${id}`)?.some(r => r.min === +min && r.avg === +avg && r.mats === mats), `${prof} ${id} ${min}/${avg} ${mats}`);
});

test('佇列：浮動產量算最少（10 次重磅青銅炸彈＝20 個，要 40 個就還缺 20）', () => {
  assert.deepEqual(out.filter(l => l[0] === 'Q'), [['Q', '2', '4', '20']]);
});

test('商人單價：一份 5 個的已換成單個（ItemSparse BuyPrice ÷ VendorStackCount）', () => {
  assert.deepEqual([159, 2678, 3371, 3372, 4536, 8925].map(id => D.vendor[id]), [5, 2, 4, 40, 5, 500]);
});

test('有商人價的東西都有商人位置；預設路線不靠節慶任務的圖樣', () => {
  const sold = new Set([...read('addon/ShengProfession/RecipeVendors.lua').matchAll(/^ {2}\[(\d+)\]/gm)].map(m => m[1]));
  assert.deepEqual(Object.keys(D.vendor).filter(id => !sold.has(id)), []);
  for (const [prof, i] of Object.entries(D.defaultVariant)) assert.ok(D.variants[prof][i].steps.every(s => s.src !== '春节任务'), prof);
});

let bad = 0;
for (const [name, fn] of cases) {
  try { fn(); console.log('ok  ', name); } catch (e) { bad++; console.log('FAIL', name, '\n    ', e.message.split('\n').slice(0, 8).join('\n     ')); }
}
console.log(`${cases.length - bad}/${cases.length} 通過（${jobs.length} 個情境）`);
process.exit(bad ? 1 : 0);
