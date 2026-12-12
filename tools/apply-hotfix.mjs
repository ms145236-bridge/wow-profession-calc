// 直接把 hotfix.mjs、game-facts.mjs 套到現有的 index.html，並換上最新的 template.html、calc.js（沒有 raw.json 時用，其他資料不動）
// 用法（在 tools 裡）：node apply-hotfix.mjs，接著在 repo 根目錄 node tools/proflevel-data.mjs
import fs from 'fs';
import { applyHotfix } from './hotfix.mjs';
import { applyFacts } from './game-facts.mjs';
const file = process.argv[2] || '../index.html';
const s = fs.readFileSync(file, 'utf8');
const m = s.match(/const DATA = (\{.*?\});\r?\n/s);
const D = JSON.parse(m[1]);
let n = 0;
for (const [prof, vs] of Object.entries(D.variants)) vs.forEach(v => { n += applyHotfix(prof, v.steps); });
applyFacts(D);
fs.writeFileSync(file, fs.readFileSync('template.html', 'utf8').replace('/*DATA*/null', () => JSON.stringify(D))
  .replace('/*CALC*/', () => fs.readFileSync('calc.js', 'utf8').replace(/if \(typeof module.*/, '')));
console.error('修正材料', n, '處');
