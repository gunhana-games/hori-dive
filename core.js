// ---- 遊びの決まりだけ（絵も音もなし）。自動プレイでも同じ物を使う ----
function newNap(n, rnd = Math.random, opt = {}) { // n = 1〜3回目（二度寝は4〜6）
  const nap = { n, z: 0, v: opt.free ? P.speed * (1 + ((opt.pw || {}).fast || 0) * POWER.fast[3]) : P.speed * Math.pow(P.napUp, n - 1), i: 0, mul: 1, luck: 1, pool: opt.pool || THEMES, second: !!opt.second, free: !!opt.free, pw: opt.pw || {}, yen: 0, clocks: [], tc: 1.2, x: 0, y: 0, bonus: 0, sheep: [], ts: .5, rnd, ev: [], over: false, last: '' };
  nextFloor(nap); return nap;
}
function nextFloor(p) {
  const r = p.rnd, g = Math.max(P.gap[0] + r() * (P.gap[1] - P.gap[0]), p.v * P.look) + (p.i ? 0 : P.first);
  const L = P.odds.filter(o => !p.free || p.i || o[0] <= ENDLESS.first);
  let q = r() * L.reduce((a, o) => a + o[1], 0), odds = L[0][0]; for (const [c, w] of L) { odds = c; if ((q -= w) < 0) break; }
  const base = p.free ? 100 - (100 - odds) * Math.exp(-ENDLESS.hard * (p.n - 1) ** 2) * Math.pow(1 - ENDLESS.deep, p.i) : odds; // エンドレスは、寝るたびに床がかたくなり、力でうすくなる。画面の数字も、この確率そのまま
  if (p.free) odds = Math.max(1, Math.min(98, Math.round(base - (p.pw.thin || 0) * POWER.thin[3])));
  if (p.n === 1 && p.i === 0) odds = 0; // いちばん最初の床は 0%（ぬけられることを知ってもらう）
  const real = r() * 100 < odds;
  let t; do t = p.pool[Math.floor(r() * p.pool.length)]; while (t === p.last); p.last = t;
  p.floor = { z: p.z + g, real, odds, pay: p.free ? Math.round((P.pay / (1 - odds / 100) - 1 + .1) * (1 + (p.pw.bai || 0) * POWER.bai[3]) * 10) / 10 : Math.round(P.pay / (1 - odds / 100) * 10) / 10, yen: Math.round(ENDLESS.yen / (1 - Math.min(90, base) / 100) * Math.pow(ENDLESS.rich, p.n - 1) * (1 + p.i * ENDLESS.streak) * (1 + (p.pw.coin || 0) * POWER.coin[3])), theme: t, seed: Math.floor(r() * 1e6), odd: '' };
  if (!real && odds >= P.oddMin && r() < P.odd) { const K = Object.keys(ODDITY); p.floor.odd = K[Math.floor(r() * K.length)]; }
}
function stepNap(p, dt) {
  if (p.over) return;
  p.z += p.v * dt; p.ts -= dt;
  if (p.ts <= 0) { const r = p.rnd, a = r() * 6.283, q = 1 + r() * (P.range - .5); p.sheep.push({ z: p.z + P.ahead, x: Math.cos(a) * q, y: Math.sin(a) * q }); p.ts = (P.sheepEvery[0] + r() * (P.sheepEvery[1] - P.sheepEvery[0])) / (1 + (p.pw.sheep || 0) * POWER.sheep[3]); }
  p.sheep = p.sheep.filter(s => { if (s.z > p.z) return true; if (Math.hypot(s.x - p.x, s.y - p.y) < P.reach) { p.bonus += P.sheep; if (p.free) p.yen += Math.round(2 * Math.pow(ENDLESS.rich, p.n - 1) * (1 + (p.pw.coin || 0) * POWER.coin[3])); p.ev.push('sheep'); } return false; });
  if (p.second) { // 二度寝：目覚ましにさわると起こされて、その回の深さは0になる
    p.tc -= dt; if (p.tc <= 0) { const r = p.rnd, a = r() * 6.283, q = r() * P.range, go = r() < SECOND.aim; p.clocks.push({ z: p.z + P.ahead, x: go ? p.x : Math.cos(a) * q, y: go ? p.y : Math.sin(a) * q }); p.tc = SECOND.every[0] + r() * (SECOND.every[1] - SECOND.every[0]); }
    p.clocks = p.clocks.filter(s => { if (s.z > p.z) return true; if (!p.over && Math.hypot(s.x - p.x, s.y - p.y) < SECOND.reach) { p.over = p.ring = true; p.ev.push('ring'); } return false; });
    if (p.ring) return;
  }
  if (p.z >= p.floor.z) {
    if (p.floor.real) { p.z = p.floor.z; p.over = true; p.ev.push('hit'); }
    else { p.passed = p.floor; p.i++; p.yen += p.free ? p.floor.yen : 0; p.free ? p.mul += p.floor.pay : p.mul *= p.floor.pay; // エンドレスは、倍率を足していく（かけると、すぐ読めない数になる）
      p.luck *= 1 - p.floor.odds / 100; p.v = Math.min(p.free ? ENDLESS.maxSpeed : P.maxSpeed, p.v * P.floorUp); nextFloor(p); p.ev.push('pass'); }
  }
}
function wakeNap(p) { // 起きた時の深さと倍率
  const d = p.floor.z - p.z, base = Math.round(p.z + p.bonus); let mul = 1;
  for (const [m, k] of P.near) if (d <= m) { mul = k; break; }
  if (p.ring) return { d: 999, mul: 1, real: false, ring: true, base: Math.round(p.z + p.bonus), score: 0 };
  const sec = p.second ? SECOND.mul : 1;
  return { d, near: mul, dream: p.mul, sec, odds: p.floor.odds, mul: p.mul * mul * sec, real: p.floor.real, base, score: Math.round(base * p.mul * mul * sec) };
}
const priceOf = (k, v) => Math.round(POWER[k][1] * Math.pow(POWER[k][2], v)); // 力の値段（v＝いまの段）
// 夜のスコア：深さ（目標の何倍か）＋残した寝落ち＋通した薄さ
function nightScore(total, goal, left, luck) {
  const depth = Math.round((1000 + 500 * Math.log2(Math.max(1, total / goal))) / 10) * 10, rest = left * 500, thin = Math.round(20 * Math.log2(1 / luck)) * 10;
  return { depth, rest, thin, all: depth + rest + thin };
}
