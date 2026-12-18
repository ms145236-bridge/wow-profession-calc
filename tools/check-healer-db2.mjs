// 把 healer-data.js 每一階的基礎量、係數、法力、施法、冷卻、持續時間逐欄比對永恆 DB2。
// 用法：node tools/check-healer-db2.mjs [build]（預設 1.60.1.71542，資料向 wago.tools 下載）
// 原始 DB2 與正式熱修分開列，未符合預期的差異以 1 結束；KNOWN 列的是刻意不同的欄位。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { SPELLS, OATH_MAX } = new Function(fs.readFileSync(path.join(root, 'healer-data.js'), 'utf8') + ';return { SPELLS, OATH_MAX };')();
const build = process.argv[2] || '1.60.1.71542';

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
const KNOWN = { pen: { cast: [0, 2], duration: [0, 2] }, tranq: { cast: [0, 10] }, pws: { cd: [4, 15] } };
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
// https://us.forums.blizzard.com/en/wow/t/2403040 12/11 盾與 12/15 治療熱修。
// 各欄分別鎖定「指定版本的原始 DB2 值、插件值」，不接受兩版本混用或重套增幅。
// 未核對過的版本直接比對，不套用下列轉換。
const legacy = build === '1.60.1.71427';
const verified = legacy || build === '1.60.1.71542';
function hotfix(s) {
  if (!verified) return {};
  const i = s.rank - 1;
  const pair = (old, current, live = current) => [legacy ? old : current, live];
  if (s.id === 'pws') {
    const shield = pair([44, 86, 154, 226, 291, 368, 470, 591, 749, 928][i],
      [57, 112, 200, 294, 378, 478, 564, 680, 801, 928][i]);
    return { healMin: shield, healMax: shield };
  }
  if (s.id === 'hs') {
    const base = [137, 187, 276, 384][i];
    const variance = [0.07547169924, 0.07547169924, 0.07586207241, 0.07894736528][i];
    // 原始浮點範圍加倍。保留插件原來的整數端點口徑，平均治療量同 DB2。
    const bounds = sign => {
      const raw = base * (1 + sign * variance / 2);
      return pair(raw, raw * 2, Math.round(raw) * 2);
    };
    return { healMin: bounds(-1), healMax: bounds(1) };
  }
  if (s.id === 'pen') {
    const total = [126, 200, 268, 425][i] * 3;
    return { healMin: pair(total, total * 2), healMax: pair(total, total * 2) };
  }
  if (s.id === 'vigil') {
    return { mana: pair([730, 1000, 1340][i], [585, 800, 1070][i]) };
  }
  if (s.id === 'ript') {
    const tick = [89, 115, 161][i];
    // 兩版的週期欄都是 15 秒內 5 跳。插件另計施放當下的一跳。
    const total = pair(tick * 5, tick * 5, tick * 6);
    return { healMin: total, healMax: total, cd: pair(12, 8), coeff: pair(0.10000000149 * 5, 0.20000000298 * 5, 1.2) };
  }
  return {};
}

if (verified) {
  // 只核對天賦效果。遊戲提供的是折扣後的法力消耗，不能再扣一次。
  for (const [id, index, expected] of [['402000', 1, legacy ? -15 : -60], ['1328569', 0, 50]]) {
    const row = effects.get(id)?.find(e => Number(e.EffectIndex) === index);
    if (Number(row?.EffectBasePointsF) !== expected) throw new Error(id + ' 天賦效果異常');
  }
  const growth = legacy ? [10, 2.916670084, 5.75] : [10, 5.833340168, 10];
  for (const [i, key] of ['hl', 'fol', 'hs'].entries()) {
    const e = effects.get('1328548').find(e => Number(e.EffectIndex) === i);
    if (Number(e.EffectBasePointsF) !== 0 || Number(e.EffectRealPointsPerLevel) !== growth[i]
        || OATH_MAX[key] !== [600, 350, 600][i]) throw new Error('聖光誓言 1328548 加成異常 ' + key);
  }
}

const adjusted = [];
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
  const patch = hotfix(s);
  if (verified && s.id === 'ript' && (duration !== 15 || Number(aura.EffectAuraPeriod) !== 3000
      || Number(effects.get(id).find(e => e.EffectIndex === '2')?.EffectBasePointsF) !== (legacy ? 25 : 50))) {
    return [`激流 ${id} 持續時間、週期或治療鍊加成異常`];
  }
  return Object.entries(want).flatMap(([k, v]) => {
    const label = `${s.name} ${s.rank} 階（${id}）${k}：資料 ${s[k]}，DB2 ${+v.toFixed(3)}`;
    if (!Number.isFinite(v) || !Number.isFinite(s[k])) return [label];
    const expected = patch[k] || KNOWN[s.id]?.[k];
    if (expected) {
      const [raw, live] = expected;
      if (Math.abs(v - raw) > 1e-8 || s[k] !== live) return [`${label}，預期 DB2 ${raw}、資料 ${live}`];
      if (patch[k] && (s.id === 'hs' ? legacy : raw !== live)) adjusted.push(label);
    } else if (Math.abs(v - s[k]) > (tolerance[k] || 0.001)) return [label];
    return [];
  });
});
adjusted.forEach(d => console.log('已核對熱修　' + d));
diffs.forEach(d => console.log('差異　' + d));
console.log(`${build}：比對 ${SPELLS.length} 階，${adjusted.length} 欄與原始 DB2 不同但符合熱修，${diffs.length} 處未符合預期`);
process.exitCode = diffs.length ? 1 : 0;
