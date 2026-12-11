// WoW Forever 熱修正：原站資料還沒更新的配方材料（每做 1 次需要的數量）
// 2026-11-11 熱修正：多個裁縫包包改為需要更多布卷（格數也增加）
export const HOTFIX = {
  tailoring: {
    4241: { 2997: 5 },  // 綠色毛紡包：毛布卷 4 → 5（10 格）
    5763: { 2997: 5 },  // 紅色毛紡包：毛布卷 4 → 5（10 格）
    5764: { 4305: 5 },  // 綠色絲綢背包：絲綢卷 4 → 5（12 格）
    5765: { 4305: 6 },  // 黑色絲綢背包：絲綢卷 5 → 6（12 格）
    10051: { 4339: 5 }, // 紅色魔紋包：魔紋布卷 4 → 5（14 格）
  },
};
// 越後面越難升、次數只能估的步驟：做到技能到這步的終點才換下一步（插件佇列照技能扣），材料顯示成估計（%d＝整步材料數）
// 140–150 魔紋布卷：149 是綠色，常要做好幾次才升（Polestar #5740 實測 149 做到第 23 個）
export const UNTIL_SKILL = {
  tailoring: { 4339: '約 %d 塊，到 149 還沒升就每次補 5 塊' },
};

// 套用到路線步驟：s.m 是整步的總量（每次數量 × 次數 s.c）
export function applyHotfix(prof, steps) {
  for (const s of steps) if (s.k === 'i' && UNTIL_SKILL[prof]?.[s.id]) s.n = UNTIL_SKILL[prof][s.id];
  const fix = HOTFIX[prof];
  if (!fix) return 0;
  let n = 0;
  for (const s of steps) {
    const f = s.k === 'i' && fix[s.id];
    if (!f) continue;
    for (const m of s.m) if (f[m[0]] != null && m[1] !== f[m[0]] * s.c) { m[1] = f[m[0]] * s.c; n++; }
  }
  return n;
}
