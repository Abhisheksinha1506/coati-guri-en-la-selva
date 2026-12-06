'use strict';
// Coati Guri tribute — jungle renderer with camera follow.
const RENDER = (() => {
  const VW = 900, VH = 620;
  function draw(ctx, s) {
    ctx.fillStyle = '#0d2818'; ctx.fillRect(0, 0, VW, VH);
    if (s.phase === 'title') return drawTitle(ctx, s);
    if (s.phase === 'win' || s.phase === 'zoneclear') return drawEnd(ctx, s);
    const p = s.p;
    const camX = Math.max(0, Math.min(DATA.world.w - VW, p.x - VW / 2));
    const camY = Math.max(0, Math.min(DATA.world.h - VH, p.y - VH / 2));
    ctx.save(); ctx.translate(-camX, -camY);
    // jungle floor texture
    ctx.fillStyle = DATA.zones[s.zone].color;
    ctx.globalAlpha = 0.25; ctx.fillRect(camX, camY, VW, VH); ctx.globalAlpha = 1;
    // trees (deterministic pseudo-random)
    for (let i = 0; i < 60; i++) {
      const tx = (i * 197) % DATA.world.w, ty = (i * 331) % DATA.world.h;
      if (tx < camX - 60 || tx > camX + VW + 60 || ty < camY - 60 || ty > camY + VH + 60) continue;
      ctx.fillStyle = '#2e7d32'; ctx.beginPath(); ctx.arc(tx, ty, 26 + (i % 4) * 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#1b5e20'; ctx.beginPath(); ctx.arc(tx + 8, ty + 6, 18, 0, 7); ctx.fill();
      ctx.fillStyle = '#5d4037'; ctx.fillRect(tx - 4, ty + 18, 8, 14);
    }
    // hazards: thorn circles
    for (const h of s.hazards) {
      if (h.x < camX - h.r || h.x > camX + VW + h.r || h.y < camY - h.r || h.y > camY + VH + h.r) continue;
      ctx.fillStyle = 'rgba(239,83,80,0.25)'; ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, 7); ctx.fill();
      ctx.strokeStyle = '#ef5350'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#ef5350'; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'center';
      ctx.fillText('!', h.x, h.y + 6);
    }
    // items
    for (const it of s.items) {
      if (it.got) continue;
      const bob = Math.sin(s.time * 3 + it.bob) * 4;
      const k = DATA.kinds[it.kind];
      ctx.fillStyle = k.color;
      ctx.beginPath(); ctx.arc(it.x, it.y + bob, 11, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(k.name[0], it.x, it.y + bob + 1);
      ctx.textBaseline = 'alphabetic';
    }
    // portal
    if (s.portal.active) {
      const pu = 1 + Math.sin(s.time * 4) * 0.12;
      ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(s.portal.x, s.portal.y, 30 * pu, 0, 7); ctx.stroke();
      ctx.fillStyle = 'rgba(255,213,79,0.2)'; ctx.beginPath(); ctx.arc(s.portal.x, s.portal.y, 24 * pu, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 13px monospace'; ctx.textAlign = 'center';
      ctx.fillText('SALIDA', s.portal.x, s.portal.y - 42);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(s.portal.x, s.portal.y, 20, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(s.portal.x, s.portal.y, 20, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    }
    // player: coati (ringed tail!)
    ctx.fillStyle = '#a1887f'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 14, 11, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#8d6e63'; ctx.beginPath(); ctx.arc(p.x + 11, p.y - 4, 8, 0, 7); ctx.fill();
    // snout + eye
    ctx.fillStyle = '#5d4037'; ctx.beginPath(); ctx.arc(p.x + 17, p.y - 3, 4, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x + 12, p.y - 7, 2.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(p.x + 12.6, p.y - 7, 1.2, 0, 7); ctx.fill();
    // ringed tail
    ctx.strokeStyle = '#a1887f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const tw = Math.sin(s.time * 6) * 8;
    ctx.beginPath(); ctx.moveTo(p.x - 12, p.y); ctx.quadraticCurveTo(p.x - 26, p.y + tw * 0.4, p.x - 30, p.y + tw); ctx.stroke();
    ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      const tt = i / 4;
      const rx = p.x - 12 - 18 * tt, ry = p.y + tw * tt * tt;
      ctx.beginPath(); ctx.arc(rx, ry, 3.4, 0, 7); ctx.stroke();
    }
    // particles
    for (const pt of s.parts) { ctx.globalAlpha = Math.min(1, pt.t * 2); ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    ctx.restore();
    // HUD
    ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(0, 0, VW, 46);
    ctx.font = 'bold 14px monospace'; ctx.textAlign = 'left';
    ctx.fillStyle = '#fff'; ctx.fillText(`${DATA.zones[s.zone].name}`, 12, 20);
    ctx.fillStyle = '#90caf9'; ctx.font = '11px monospace'; ctx.fillText(DATA.zones[s.zone].sub, 12, 36);
    ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 14px monospace'; ctx.textAlign = 'right';
    ctx.fillText(`PUNTOS ${s.score}`, VW - 12, 20);
    ctx.fillStyle = '#81c784'; ctx.textAlign = 'left'; ctx.font = 'bold 14px monospace';
    ctx.fillText(`${s.collected}/${DATA.zones[s.zone].need}`, 300, 20);
    if (s.msgT > 0) { ctx.fillStyle = '#fff'; ctx.font = 'bold 15px monospace'; ctx.textAlign = 'center'; ctx.fillText(s.msg, VW / 2, VH - 14); }
    // fact card
    if (s.fact) {
      ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fillRect(VW / 2 - 280, VH - 120, 560, 96);
      ctx.strokeStyle = s.fact.color; ctx.lineWidth = 3; ctx.strokeRect(VW / 2 - 280, VH - 120, 560, 96);
      ctx.fillStyle = '#1b5e20'; ctx.font = 'bold 15px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`¡${s.fact.name.toUpperCase()}!`, VW / 2, VH - 98);
      ctx.fillStyle = '#333'; ctx.font = '12px monospace';
      wrap(ctx, s.fact.fact, VW / 2, VH - 78, 520, 16);
    }
    if (s.phase === 'zoneclear') { ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 30px monospace'; ctx.textAlign = 'center'; ctx.fillText('¡ZONA COMPLETA!', VW / 2, VH / 2); }
  }
  function wrap(ctx, text, cx, y, maxW, lh) {
    const words = text.split(' '); let line = '', yy = y;
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, cx, yy); line = w; yy += lh; }
      else line = test;
    }
    if (line) ctx.fillText(line, cx, yy);
  }
  function drawTitle(ctx, s) {
    ctx.fillStyle = '#0d2818'; ctx.fillRect(0, 0, VW, VH);
    // simple jungle bg
    ctx.fillStyle = '#1b5e20';
    for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc((i * 173) % VW, 60 + (i * 97) % 200, 30 + i % 3 * 10, 0, 7); ctx.fill(); }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffcc80'; ctx.font = 'bold 46px monospace';
    ctx.fillText('COATI GURI', VW / 2, VH / 2 - 80);
    ctx.fillStyle = '#a5d6a7'; ctx.font = 'bold 20px monospace';
    ctx.fillText('EN LA SELVA', VW / 2, VH / 2 - 50);
    ctx.fillStyle = '#ccc'; ctx.font = '14px monospace';
    ctx.fillText('demo tribute — educational jungle explorer for kids', VW / 2, VH / 2 - 16);
    ctx.fillText('ARROWS/WASD move · collect items · avoid thorns!', VW / 2, VH / 2 + 14);
    ctx.fillText('each pickup teaches a fun animal fact', VW / 2, VH / 2 + 36);
    ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 18px monospace';
    ctx.fillText('— PRESS ENTER —', VW / 2, VH / 2 + 90);
  }
  function drawEnd(ctx, s) {
    ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(0, 0, VW, VH);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 40px monospace';
    ctx.fillText('¡FELICIDADES!', VW / 2, VH / 2 - 30);
    ctx.fillStyle = '#fff'; ctx.font = '18px monospace';
    ctx.fillText(`SCORE ${s.score} — ¡Guri exploró toda la selva!`, VW / 2, VH / 2 + 10);
    ctx.fillText('ENTER — title', VW / 2, VH / 2 + 50);
  }
  return { draw, VW, VH };
})();
