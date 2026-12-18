// Service Worker: zeigt Push-Nachrichten an und rechnet dabei aus der gespeicherten Runde aus,
// wer trinkt, exen muss oder verteilen darf. Die Buchung selbst macht die Seite beim nächsten Öffnen.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

// Offline: immer zuerst das Netz (neue Versionen sofort sichtbar), bei fehlendem Netz die zuletzt
// geladene Fassung aus dem Cache. Nur eigene Dateien, keine /api/-Antworten (Live-Daten bleiben live).
const CACHE = 'klirr-offline-v1';
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/') || url.pathname === '/sw.js') return;
  const nav = req.mode === 'navigate';
  e.respondWith((async () => {
    const net = fetch(req);
    net.catch(() => {});
    try {
      const res = nav ? await Promise.race([net, new Promise((_, rej) => setTimeout(() => rej(new Error('langsam')), 4000))]) : await net;
      if (res.ok && res.type === 'basic') { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy))); }
      return res;
    } catch (err) {
      const hit = await caches.match(req, { ignoreSearch: nav });
      if (hit) return hit;
      if (nav) { const home = await caches.match('/'); if (home) return home; }
      return net; // kein Cache: auf das langsame Netz warten (oder dessen Fehler zeigen)
    }
  })());
});

function idbGet(key) {
  return new Promise((resolve) => {
    const req = indexedDB.open('kt', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onerror = () => resolve(undefined);
    req.onsuccess = () => {
      const tx = req.result.transaction('kv', 'readonly');
      const get = tx.objectStore('kv').get(key);
      get.onsuccess = () => resolve(get.result);
      get.onerror = () => resolve(undefined);
    };
  });
}

// Gleiche Vereinserkennung wie auf der Seite ("FC Cologne" = "1. FC Köln").
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const GENERIC = new Set(['fc', 'sv', 'vfb', 'vfl', 'tsg', 'fsv', 'sc', 'rb', 'sg', 'bsc', 'borussia', 'bayer', 'eintracht', 'hertha', 'union', 'st', '1', '04', '05', '07', '09', '1846', '1899', '1900', '1910', 'munich', 'munchen']);
const ALIAS = { cologne: 'koln', hamburger: 'hamburg', nuremberg: 'nurnberg', monchengladbach: 'gladbach', hanover: 'hannover' };
const clubKey = (name) => norm(name).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter((t) => t && !GENERIC.has(t)).map((t) => ALIAS[t] || t).at(-1) || norm(name);
const lastName = (name) => norm(name).replace(/[^a-z0-9 -]/g, '').split(' ').filter(Boolean).at(-1) || '';

function describe(msg, round) {
  const players = round?.players || [];
  // Gleiche Regelwerte wie auf der Seite: Anzahl, 'ex' oder 0 (aus).
  const RULES = { teamGoal: ['give', 3], conceded: ['drink', 2], pickGoal: ['give', 'ex'], red: ['drink', 'ex'], halftime: ['drink', 1], win: ['give', 'ex'], draw: ['drink', 1], loss: ['drink', 'ex'] };
  const values = { ...Object.fromEntries(Object.entries(RULES).map(([k, [, d]]) => [k, d])), ...(round?.values || {}) };
  const owners = (team) => players.filter((p) => (p.teams || []).some((t) => clubKey(t) === clubKey(team)));
  const pickers = (name) => players.filter((p) => (p.picks || []).some((k) =>
    [k.orig, ...(k.history || []), k.name].some((n) => norm(n) === norm(name) || lastName(n) === lastName(name))));
  const names = (list) => list.map((p) => p.name).join(', ');
  // "Anna trinkt 2", "Anna, Ben müssen exen", "Ben verteilt ein Ex"
  const line = (list, key) => {
    const v = values[key], give = RULES[key][0] === 'give', many = list.length > 1;
    if (!list.length || !v) return null;
    if (v === 'ex') return give ? `${names(list)} ${many ? 'verteilen je' : 'verteilt'} ein Ex` : `${names(list)} ${many ? 'müssen' : 'muss'} exen`;
    return `${names(list)} ${give ? (many ? 'verteilen' : 'verteilt') : (many ? 'trinken' : 'trinkt')} ${v}`;
  };
  const score = (e) => `${e.home} ${e.hs}:${e.as} ${e.away}`;

  let title = '';
  const lines = [];
  const push = (l) => { if (l) lines.push(l); };
  for (const e of msg.events || []) {
    if (e.kind === 'goal') {
      title ||= `Tor für ${e.team}`;
      lines.push(score(e));
      push(line(owners(e.team), 'teamGoal'));
      push(line(owners(e.opp), 'conceded'));
    } else if (e.kind === 'scorer') {
      title ||= `${e.player} trifft ${e.minute}`;
      if (title.startsWith('Tor für')) lines.unshift(`Torschütze: ${e.player} ${e.minute}`);
      push(line(pickers(e.player), 'pickGoal'));
    } else if (e.kind === 'red') {
      title ||= `Rot für ${e.player} ${e.minute}`;
      push(line([...new Set([...pickers(e.player), ...owners(e.team)])], 'red'));
    } else if (e.kind === 'ht') {
      title ||= `⏸️ Halbzeit: ${score(e)}`;
      const behind = e.hs === e.as ? null : e.hs < e.as ? e.home : e.away;
      if (behind) push(line(owners(behind), 'halftime'));
    } else if (e.kind === 'ft') {
      title ||= `Abpfiff: ${score(e)}`;
      if (e.hs === e.as) {
        push(line([...owners(e.home), ...owners(e.away)], 'draw'));
      } else {
        const [win, lose] = e.hs > e.as ? [e.home, e.away] : [e.away, e.home];
        push(line(owners(lose), 'loss'));
        push(line(owners(win), 'win'));
      }
    }
  }
  return { title: title || 'Konferenztrinken', body: [...new Set(lines)].join('\n') || 'Neues aus der Konferenz' };
}

self.addEventListener('push', (event) => {
  event.waitUntil((async () => {
    let msg = {};
    try { msg = event.data ? event.data.json() : {}; } catch {}
    // iOS entzieht Push-Abos, wenn eine Nachricht ohne sichtbare Mitteilung endet – daher immer etwas anzeigen.
    let title = 'Konferenztrinken', body = 'Neues aus der Konferenz';
    try { ({ title, body } = describe(msg, await idbGet('round'))); } catch {}
    await self.registration.showNotification(title, {
      body,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: `kt-${msg.id || 'x'}-${Date.now()}`,
      data: { url: '/konferenz.html' },
    });
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) if ('focus' in c && c.url.includes('/konferenz')) return c.focus();
    return self.clients.openWindow('/konferenz.html');
  })());
});
