// Klirr Arcade-Effekte für alle Spiele: Chiptune-Sounds, Treffer-Momente, hochzählende Punkte,
// Münz-Start im Hub, Glücksrad-Ticken und die Bestenliste (Siege pro Person).
// Alles respektiert „Bewegung reduzieren“; Sound ist standardmäßig aus.
(function () {
  if (window.KlirrArcade) return;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const arcade = () => document.documentElement.dataset.skin === 'arcade';
  const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  // ---------- Sound (Web Audio, keine Dateien) ----------
  let ctx = null;
  const soundOn = () => get('klirr-sound', 'off') === 'on';
  const keysOn = () => get('klirr-keys', 'off') === 'on';
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, start, dur, { type = 'square', vol = 0.06, slide = 0 } = {}) {
    const a = ac(); if (!a) return;
    const t = a.currentTime + start, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  const SFX = {
    coin: () => { tone(988, 0, 0.08); tone(1319, 0.08, 0.28); },
    right: () => { tone(784, 0, 0.09); tone(1047, 0.09, 0.09); tone(1568, 0.18, 0.22); },
    wrong: () => { tone(196, 0, 0.32, { type: 'sawtooth', vol: 0.05, slide: -90 }); },
    tick: () => tone(1200, 0, 0.03, { vol: 0.035 }),
    wheel: () => tone(1800, 0, 0.015, { type: 'triangle', vol: 0.05 }),
    win: () => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.11, i === 5 ? 0.45 : 0.1)); },
    key: () => tone(660, 0, 0.02, { type: 'triangle', vol: 0.025 }),
  };
  function sfx(name) { if (name === 'key' ? keysOn() : soundOn()) try { SFX[name]?.(); } catch {} }

  // ---------- Pixel-Sterne / Wackeln ----------
  function stars(x, y, color = '#fff200', n = 10) {
    if (reduced()) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'ka-star'; s.textContent = '★';
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.4, d = 60 + Math.random() * 50;
      s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 30}px;color:${i % 3 ? color : '#fff'}`;
      document.body.append(s); setTimeout(() => s.remove(), 900);
    }
  }
  function shake(el) {
    if (!el || reduced()) return;
    el.classList.remove('ka-shake'); void el.offsetWidth; el.classList.add('ka-shake');
    setTimeout(() => el.classList.remove('ka-shake'), 450);
  }

  // ---------- Richtig / Falsch / Tasten ----------
  const RIGHT = '.judge .yes, .judge .right, .guess .yes, .big.ok';
  const WRONG = '.judge .no, .judge .wrong, .guess .no, .big.bad';
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button, a.gm, .wt');
    if (!b) return;
    if (b.matches(RIGHT)) { const r = b.getBoundingClientRect(); stars(r.left + r.width / 2, r.top, '#87c540'); sfx('right'); return; }
    if (b.matches(WRONG)) { shake(b.closest('#stage, .qv-in, main') || b); sfx('wrong'); return; }
    sfx('key');
  }, true);

  // ---------- Münz-Start im Hub ----------
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('#games a.gm');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    sfx('coin');
    if (reduced() || !arcade()) return;
    e.preventDefault();
    const r = a.getBoundingClientRect();
    const coin = document.createElement('span'); coin.className = 'ka-coin';
    coin.style.cssText = `left:${r.left + r.width / 2 - 14}px;top:${r.top - 40}px`;
    document.body.append(coin);
    const crt = document.createElement('div'); crt.className = 'ka-crt'; document.body.append(crt);
    setTimeout(() => { location.href = a.href; }, 420);
    setTimeout(() => { coin.remove(); crt.remove(); }, 1500);
  });
  addEventListener('pageshow', () => document.querySelectorAll('.ka-coin, .ka-crt').forEach((n) => n.remove()));

  // ---------- Punkte zählen hoch ----------
  const SCORE_SEL = ['.sc b', '.board .t b', '.board__score', '.player__total > :first-child', '.p .cells b', '.scoreboard__score'];
  const last = new Map();
  const num = (t) => { const m = String(t).replace(/\./g, '').match(/^\s*([−-]?\d+)\s*$/); return m ? Number(m[1].replace('−', '-')) : null; };
  function countUp(el, from, to) {
    const fmt = (v) => (Math.abs(to) >= 1000 ? v.toLocaleString('de-DE') : String(v));
    const delta = to - from;
    const host = el.closest('.sc, .t, .player__btn, .board, .p, .scoreboard__side') || el.parentElement;
    if (host && delta) {
      const f = document.createElement('span'); f.className = 'ka-delta' + (delta < 0 ? ' neg' : '');
      f.textContent = (delta > 0 ? '+' : '−') + Math.abs(delta).toLocaleString('de-DE');
      host.style.position ||= 'relative'; host.append(f); setTimeout(() => f.remove(), 1100);
    }
    if (reduced()) return;
    const t0 = performance.now(), dur = Math.min(700, 250 + Math.abs(delta) * 3);
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(Math.round(from + delta * (1 - (1 - k) ** 3)));
      if (k < 1) requestAnimationFrame(step); else el.textContent = fmt(to);
    };
    requestAnimationFrame(step);
  }
  let scanning = false;
  function scanScores() {
    if (scanning) return; scanning = true;
    requestAnimationFrame(() => {
      scanning = false;
      SCORE_SEL.forEach((sel) => document.querySelectorAll(sel).forEach((el, i) => {
        if (el.dataset.kaBusy) return;
        const key = sel + '#' + i, v = num(el.textContent);
        if (v === null) return;
        const prev = last.get(key);
        last.set(key, v);
        if (prev !== undefined && prev !== v) { el.dataset.kaBusy = '1'; countUp(el, prev, v); setTimeout(() => delete el.dataset.kaBusy, 800); }
      }));
    });
  }

  // ---------- Uhr: Ticken in den letzten 5 Sekunden ----------
  let lastTick = null;
  function checkTimer() {
    const t = document.querySelector('#timer, #qtimer, .timer');
    if (!t) return;
    const v = num(t.textContent);
    if (v !== null && v > 0 && v <= 5 && v !== lastTick) { lastTick = v; sfx('tick'); }
  }

  // ---------- Glücksrad: Ticken pro Feld, Lichter nur beim Drehen ----------
  function watchWheel(w) {
    if (w.dataset.kaWheel) return; w.dataset.kaWheel = '1';
    const wrap = w.closest('.wheel-wrap'); const ptr = wrap?.querySelector('.pointer');
    let raf = 0, lastSeg = null;
    const segs = () => Math.max(2, w.querySelectorAll('path').length || 12);
    const angle = () => { const m = getComputedStyle(w).transform; if (!m || m === 'none') return 0; const [a, b] = m.slice(7, -1).split(',').map(Number); return Math.atan2(b, a) * 180 / Math.PI; };
    const loop = () => {
      const seg = Math.floor(((angle() % 360) + 360) % 360 / (360 / segs()));
      if (lastSeg !== null && seg !== lastSeg) { sfx('wheel'); if (ptr && !reduced()) { ptr.classList.remove('ka-flick'); void ptr.offsetWidth; ptr.classList.add('ka-flick'); } }
      lastSeg = seg; raf = requestAnimationFrame(loop);
    };
    w.addEventListener('transitionstart', () => { wrap?.classList.add('ka-spin'); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); });
    w.addEventListener('transitionend', () => { wrap?.classList.remove('ka-spin'); cancelAnimationFrame(raf); });
  }

  // ---------- Bestenliste ----------
  function win(game, names, sig) {
    const key = `${game}:${sig}`;
    let seen = []; try { seen = JSON.parse(get('klirr-wins-seen', '[]')); } catch {}
    if (seen.includes(key)) return;
    seen.push(key); set('klirr-wins-seen', JSON.stringify(seen.slice(-200)));
    let wins = {}; try { wins = JSON.parse(get('klirr-wins', '{}')); } catch {}
    names.filter(Boolean).forEach((n) => { wins[n] = (wins[n] || 0) + 1; });
    set('klirr-wins', JSON.stringify(wins));
    sfx('win');
    setTimeout(() => stars(innerWidth / 2, innerHeight * 0.32, '#fff200', 16), 200);
  }
  function wins() { try { return JSON.parse(get('klirr-wins', '{}')); } catch { return {}; } }

  // ---------- Beobachten ----------
  const mo = new MutationObserver(() => { scanScores(); checkTimer(); document.querySelectorAll('#wheel').forEach(watchWheel); });
  const start = () => { mo.observe(document.body, { subtree: true, childList: true, characterData: true }); scanScores(); document.querySelectorAll('#wheel').forEach(watchWheel); };
  if (document.body) start(); else addEventListener('DOMContentLoaded', start);
  // Bildschirm kurz einschalten wie eine Röhre (nur beim Laden)
  if (!reduced() && arcade()) document.documentElement.classList.add('ka-boot');
  setTimeout(() => document.documentElement.classList.remove('ka-boot'), 500);

  window.KlirrArcade = { sfx, stars, shake, win, wins,
    sound: (on) => { if (typeof on === 'boolean') { set('klirr-sound', on ? 'on' : 'off'); if (on) { ac(); sfx('coin'); } } return soundOn(); },
    keys: (on) => { if (typeof on === 'boolean') set('klirr-keys', on ? 'on' : 'off'); return keysOn(); } };
})();
