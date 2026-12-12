// 把 healer-data.js 每一階的基礎量、係數、法力、施法、冷卻、持續時間逐欄比對永恆 DB2。
// 用法：node tools/check-healer-db2.mjs [build]（預設 1.60.1.71346，資料向 wago.tools 下載）
// 有差異就列出並以 1 結束；KNOWN 列的是刻意不同的欄位。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { SPELLS } = new Function(fs.readFileSync(path.join(root, 'healer-data.js'), 'utf8') + ';return { SPELLS };')();
const build = process.argv[2] || '1.60.1.71346';

// 各階施放法術 ID；實際治療在別的法術上時另列 HEAL
const CAST = {
  hl: [635, 639, 647, 1026, 1042, 3472, 10328, 10329, 25292], fol: [19750, 19939, 19940, 19941, 19942, 19943],
  hs: [1311606, 20473, 20929, 20930], vigil: [1310911, 1311590, 1311595],
  lh: [2050, 2052, 2053], heal: [2054, 2055, 6063, 6064], fh: [2061, 9472, 9473, 9474, 10915, 10916, 10917],
  gh: [2060, 10963, 10964, 10965, 25314], renew: [139, 6074, 6075, 6076, 6077, 6078, 10927, 10928, 10929, 25315],
  pws: [17, 592, 600, 3747, 6065, 6066, 10898, 10899, 10900, 10901], poh: [596, 996, 10960, 10961, 25316],
  pen: [402174, 1240720, 1240721, 1316995], pom: [401859, 1240826, 1240827], hn: [15237, 15430, 15431, 27799, 27800, 27801],
  ht: [5185, 5186, 5187, 5188, 5189, 6778, 8903, 9758, 9888, 9889, 25297],
  rejuv: [774, 1058, 1430, 2090, 2091, 3627, 8910, 9839, 9840, 9841, 25299],
  rg: [8936, 8938, 8939, 8940, 8941, 9750, 9856, 9857, 9858], rgh: [8936, 8938, 8939, 8940, 8941, 9750, 9856, 9857, 9858],
  tranq: [740, 8918, 9862, 9863], wg: [408120, 1238214, 1238215],
  hw: [331, 332, 547, 913, 939, 959, 8005, 10395, 10396, 25357], lhw: [8004, 8008, 8010, 10466, 10467, 10468],
  ch: [1064, 10622, 10623], ript: [408521, 1239242, 1239243],
};
const HEAL = { hs: [1311605, 25914, 25913, 25903], vigil: [1310912, 1311591, 1311596], hn: [23455, 23458, 23459, 27803, 27804, 27805],
  pen: [402289, 1240723, 1240724, 1316991] };
// 懺悟的引導時間與跳數在觸發法術上（2 秒 3 跳）；寧靜是引導，施法欄填引導時間；
// 盾的冷卻欄填同目標虛弱靈魂 15 秒（6788），原生冷卻 4 秒
const KNOWN = { pen: ['cast', 'duration'], tranq: ['cast'], pws: ['cd'] };
const HITS = { pen: 3 };

const csv = async t => {
  const res = process.env.DB2_DIR ? { ok: true, text: () => fs.readFileSync(path.join(process.env.DB2_DIR, t + '.csv'), 'utf8') } : await fetch(`https://wago.tools/db2/${t}/csv?build=${build}`);
  if (!res.ok) throw new Error(`${t}: HTTP ${res.status}`);
  const [head, ...rows] = (await res.text()).trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const by = (rows, key) => Map.groupBy(rows, r => r[key]);
const effects = by(await csv('SpellEffect'), 'SpellID'), power = by(await csv('SpellPower'), 'SpellID');
const cooldowns = by(await csv('SpellCooldowns'), 'SpellID'), misc = by(await csv('SpellMisc'), 'SpellID');
const castTimes = by(await csv('SpellCastTimes'), 'ID'), durations = by(await csv('SpellDuration'), 'ID');

const keys = new Set(SPELLS.map(s => s.id + ':' + s.rank));
for (const [id, ranks] of Object.entries(CAST)) ranks.forEach((_, i) => {
  if (!keys.has(id + ':' + (i + 1))) throw new Error('missing ' + id + ':' + (i + 1));
});
if (keys.size !== SPELLS.length) throw new Error('duplicate rank');
const diffs = SPELLS.flatMap(s => {
  const id = String(CAST[s.id][s.rank - 1]), healId = String((HEAL[s.id] || CAST[s.id])[s.rank - 1]), hits = HITS[s.id] || 1;
  const m = misc.get(id)[0], cd = cooldowns.get(id)?.[0];
  const duration = Number(durations.get(m.DurationIndex)?.[0].Duration || 0) / 1000;
  const direct = effects.get(healId).find(e => e.Effect === '10') || (s.id === 'pom' && effects.get(healId)[0]);
  const aura = effects.get(healId).find(e => e.EffectAura === '8' || e.EffectAura === '69');
  const main = direct || aura;
  const ticks = e => Number(e.EffectAuraPeriod) ? duration * 1000 / Number(e.EffectAuraPeriod) : 1;
  const times = direct ? hits : ticks(aura), base = Number(main.EffectBasePointsF) * times, spread = Number(main.Variance) / 2;
  const want = { mana: Number(power.get(id).find(p => p.PowerType === '0').ManaCost), cast: Number(castTimes.get(m.CastingTimeIndex)[0].Base) / 1000,
    cd: Math.max(Number(cd?.RecoveryTime || 0), Number(cd?.CategoryRecoveryTime || 0)) / 1000,
    healMin: base * (1 - spread), healMax: base * (1 + spread), coeff: Number(main.EffectBonusCoefficient) * times };
  if (s.duration) want.duration = duration;
  if (s.hotBase) Object.assign(want, { hotBase: Number(aura.EffectBasePointsF) * ticks(aura), hotCoeff: Number(aura.EffectBonusCoefficient) * ticks(aura) });
  const tolerance = { coeff: 0.002, hotCoeff: 0.002, healMin: 1, healMax: 1 };
  return Object.entries(want).filter(([k, v]) => !Number.isFinite(v) || !Number.isFinite(s[k]) || (!KNOWN[s.id]?.includes(k) && Math.abs(v - s[k]) > (tolerance[k] || 0.001)))
    .map(([k, v]) => `${s.name} ${s.rank} 階（${id}）${k}：資料 ${s[k]}，DB2 ${+v.toFixed(3)}`);
});
diffs.forEach(d => console.log(d));
console.log(`${build}：比對 ${SPELLS.length} 階，${diffs.length} 處不同`);
process.exitCode = diffs.length ? 1 : 0;
