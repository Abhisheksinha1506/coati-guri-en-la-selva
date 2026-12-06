'use strict';
const path = require('path');
global.DATA = require(path.join(__dirname, '..', 'js', 'data.js'));
const SIM = require(path.join(__dirname, '..', 'js', 'sim.js'));
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) { pass++; } else { fail++; console.log('FAIL:', n); } };
const IDLE = {};
function run(s, raw, secs) { const n = Math.round(secs / 0.016); for (let i = 0; i < n; i++) SIM.step(s, raw, 0.016); }

ok(DATA.zones.length === 3, '3 zones');
ok(Object.keys(DATA.kinds).length === 4, '4 item kinds');

const s = SIM.create();
ok(s.phase === 'title', 'title');
SIM.start(s);
ok(s.phase === 'play' && s.zone === 0, 'zone 1');
ok(s.items.length >= DATA.zones[0].need, 'items spawned');
ok(s.hazards.length === 6, 'hazards placed');

// movement
const x0 = s.p.x;
run(s, { r: true }, 0.4);
ok(s.p.x > x0, 'moves right');

// hazard slows
const px = s.p.x;
s.hazards[0].x = s.p.x; s.hazards[0].y = s.p.y; s.hazards[0].r = 100;
run(s, { r: true }, 0.3);
ok(s.p.speedMul === 0.5, 'hazard slows');

// collect all items -> portal
for (const it of s.items) if (!it.got) { s.p.x = it.x; s.p.y = it.y; SIM.step(s, {}, 0.016); }
ok(s.collected >= DATA.zones[0].need, 'collected enough: ' + s.collected);
ok(s.portal.active, 'portal activates');

// reach portal -> zoneclear -> next zone
s.p.x = s.portal.x; s.p.y = s.portal.y;
SIM.step(s, {}, 0.016);
ok(s.phase === 'zoneclear', 'zoneclear');
run(s, {}, 2.5);
ok(s.phase === 'play' && s.zone === 1, 'zone 2');

// fact card shows
const s2 = SIM.create(); SIM.start(s2);
const it0 = s2.items[0]; s2.p.x = it0.x; s2.p.y = it0.y;
SIM.step(s2, {}, 0.016);
ok(!!s2.fact, 'fact card shows');
ok(s2.factT > 0, 'fact timer');

// full win path
const s3 = SIM.create(); SIM.start(s3);
let g = 0;
while (s3.phase !== 'win' && g++ < 30000) {
  // teleport-collect everything then portal
  for (const it of s3.items) if (!it.got) { s3.p.x = it.x; s3.p.y = it.y; }
  if (s3.portal.active) { s3.p.x = s3.portal.x; s3.p.y = s3.portal.y; }
  SIM.step(s3, {}, 0.016);
  if (s3.phase === 'zoneclear') run(s3, {}, 2.3);
}
ok(s3.phase === 'win', 'win all zones: ' + s3.phase);
ok(s3.score > 0, 'score: ' + s3.score);

// bounds clamp
const s4 = SIM.create(); SIM.start(s4);
run(s4, { l: true, u: true }, 2.0);
ok(s4.p.x >= 30 && s4.p.y >= 30, 'clamped to world');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
