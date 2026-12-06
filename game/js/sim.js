'use strict';
// Coati Guri en la Selva tribute — sim core. Kid-friendly jungle explorer.
const SIM = (() => {
  const W = () => DATA.world.w, H = () => DATA.world.h;
  function create() {
    return { phase: 'title', zone: 0, score: 0, time: 0,
      p: null, items: [], hazards: [], portal: null,
      collected: 0, msg: '', msgT: 0, fact: null, factT: 0, parts: [] };
  }
  function toast(s, m) { s.msg = m; s.msgT = 1.8; }
  function showFact(s, kind) { s.fact = DATA.kinds[kind]; s.factT = 4.0; }
  function startZone(s, z) {
    s.zone = z; s.collected = 0; s.items = []; s.hazards = []; s.parts = [];
    const zn = DATA.zones[z];
    s.p = { x: 120, y: H() - 120, speedMul: 1 };
    // scatter collectibles
    for (let i = 0; i < zn.need + 4; i++) {
      const kind = ['fruit','fruit','bird','mammal','bug'][ (Math.random() * 5) | 0 ];
      s.items.push({ x: 80 + Math.random() * (W() - 160), y: 80 + Math.random() * (H() - 200),
        kind, got: false, bob: Math.random() * 6 });
    }
    // hazards: thorn patches / river bits (slow zones)
    for (let i = 0; i < 6; i++) {
      s.hazards.push({ x: 100 + Math.random() * (W() - 200), y: 100 + Math.random() * (H() - 260), r: 45 + Math.random() * 30 });
    }
    s.portal = { x: W() - 140, y: 140, active: false };
    s.phase = 'play';
    toast(s, `${zn.name} — ¡Recolecta ${zn.need}!`);
  }
  function start(s) { s.score = 0; s.time = 0; startZone(s, 0); }
  function burst(s, x, y, color, n) {
    for (let i = 0; i < n; i++) s.parts.push({ x, y, vx: (Math.random() - 0.5) * 140, vy: (Math.random() - 0.5) * 140 - 40, t: 0.5, color, r: 2 + Math.random() * 2 });
  }
  function step(s, inp, dt) {
    s.time += dt;
    if (s.msgT > 0) s.msgT -= dt;
    if (s.factT > 0) { s.factT -= dt; if (s.factT <= 0) s.fact = null; }
    for (const pt of s.parts) pt.t -= dt;
    for (let i = s.parts.length - 1; i >= 0; i--) { const pt = s.parts[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; if (pt.t <= 0) s.parts.splice(i, 1); }
    if (s.phase === 'zoneclear') { s.overT = (s.overT || 0) + dt; if (s.overT > 2.2) { if (s.zone + 1 >= DATA.zones.length) { s.phase = 'win'; s.overT = 0; } else { s.overT = 0; startZone(s, s.zone + 1); } } return; }
    if (s.phase !== 'play') return;
    const p = s.p;
    // hazards slow check
    let inHazard = false;
    for (const h of s.hazards) if (Math.hypot(h.x - p.x, h.y - p.y) < h.r) { inHazard = true; break; }
    p.speedMul = inHazard ? DATA.hazards.slow : 1;
    const mx = (inp.r ? 1 : 0) - (inp.l ? 1 : 0), my = (inp.d ? 1 : 0) - (inp.u ? 1 : 0);
    const ml = Math.hypot(mx, my) || 1;
    p.x += mx / ml * DATA.player.speed * p.speedMul * dt;
    p.y += my / ml * DATA.player.speed * p.speedMul * dt;
    p.x = Math.max(30, Math.min(W() - 30, p.x));
    p.y = Math.max(30, Math.min(H() - 30, p.y));
    p.moving = !!(mx || my);
    // collect items
    for (const it of s.items) {
      if (it.got) continue;
      if (Math.hypot(it.x - p.x, it.y - p.y) < DATA.player.radius + 14) {
        it.got = true; s.collected++; s.score += DATA.kinds[it.kind].score;
        burst(s, it.x, it.y, DATA.kinds[it.kind].color, 10);
        showFact(s, it.kind);
        toast(s, `${DATA.kinds[it.kind].name}! ${s.collected}/${DATA.zones[s.zone].need}`);
        if (s.collected >= DATA.zones[s.zone].need) s.portal.active = true;
      }
    }
    // portal
    if (s.portal.active && Math.hypot(p.x - s.portal.x, p.y - s.portal.y) < 34) {
      s.score += 100; s.phase = 'zoneclear'; s.overT = 0;
    }
  }
  return { create, start, step };
})();
if (typeof module !== 'undefined') module.exports = SIM;
