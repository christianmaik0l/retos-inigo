/* El cuaderno de retos de Iñigo — todo corre en el navegador; el progreso se guarda en este dispositivo. */
(() => {
'use strict';

/* ---------------- icons (Lucide, ISC) ---------------- */
const ICONS = {
  star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  vol:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  mute:'<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  gift:'<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  del:'<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  again:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  flag:'<path d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5"/>',
  orbit:'<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85"/><path d="M3.659 17.516A10 10 0 0 1 13.74 2.152"/><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/>',
  ghost:'<path d="M15 10v1"/><path d="M7.528 20.472a1.6 1.6 0 012.277 0l1.057 1.056a1.6 1.6 0 002.276 0l1.057-1.056a1.6 1.6 0 012.277 0l1.114 1.114a1.4 1.4 0 002.414-1V10a8 8 0 00-16 0v10.586a1.4 1.4 0 002.414 1z"/><path d="M9 10v1"/>',
  bone:'<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  storm:'<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>',
  ufo:'<ellipse cx="12" cy="14" rx="10" ry="3.5"/><path d="M7 12.6a5 5 0 0 1 10 0"/><path d="M8 18.5 6.5 21.5"/><path d="M16 18.5l1.5 3"/><path d="M12 18v3.5"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
};
const icon = (n, cls='i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------------- state ---------------- */
const KEY = 'inigo-cuaderno-v1';
const DEFAULT = {
  points: 0, earned: 0, rounds: 0, markerIdx: 0,
  levels: { suma: 1, mult: 1, div: 1, prob: 1, ingles: 1, punt: 1 },
  vales: [],
  settings: { ratePts: 100, rateRobux: 80, pin: null, sound: true, voice: true, tts: true, datos: [
    { q: '¿En dónde vives?', a: 'Tijuana' },
    { q: '¿En dónde naciste?', a: 'Tijuana' },
    { q: '¿Cómo se llama tu mamá?', a: '' },
    { q: '¿Cómo se llama tu papá?', a: '' },
    { q: '¿En qué escuela vas?', a: '' },
    { q: '¿En qué colonia vives?', a: '' },
    { q: '¿Cuál es el número de tu edificio?', a: '' },
    { q: '¿En qué calle vives?', a: '' },
    { q: '¿En qué grado y grupo vas?', a: '3 A / tercero A' },
    { q: '¿Cómo se llama tu maestra?', a: '' },
    { q: '¿Cuál es el teléfono de tu mamá?', a: '' },
    { q: '¿Cuál es el teléfono de tu papá?', a: '' },
    { q: '¿Cómo se llama tu perrita?', a: 'Luna' },
    { q: '¿A qué número llamas si hay una emergencia?', a: '911' },
  ] },
};
let S;
try { S = Object.assign(structuredClone(DEFAULT), JSON.parse(localStorage.getItem(KEY) || '{}')); S.settings = Object.assign({}, DEFAULT.settings, S.settings); S.levels = Object.assign({}, DEFAULT.levels, S.levels); }
catch { S = structuredClone(DEFAULT); }
if (!S.settings.pin) S.settings.pin = '4827';
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const save = () => { saveLocal(); schedulePush(); };
// cada cambio se sube a la nube (unos segundos después) para que el progreso sea el mismo en cualquier dispositivo
function schedulePush() { if (!window.__inigoReady) return; clearTimeout(window.__pushT); window.__pushT = setTimeout(() => syncCloud(true), 1500); }
if (!S.settings.rate2) { if (S.settings.ratePts === 1000) S.settings.ratePts = 100; S.settings.rate2 = true; save(); }
// Reinicio de progreso pedido por los papás: subir este número borra puntos, niveles y vales (no la configuración).
const RESET_VERSION = 1;
if (S.resetV !== RESET_VERSION) { const keep = S.settings; S = structuredClone(DEFAULT); S.settings = keep; S.resetV = RESET_VERSION; save(); }
// Robux: se acumulan con cada punto ganado (ya no hay vales). Migración desde los vales anteriores.
if (typeof S.robux !== 'number') {
  S.robux = S.points * S.settings.rateRobux / S.settings.ratePts + (S.vales || []).reduce((a, v) => a + (+v.robux || 0), 0);
  S.robuxPaid = (S.vales || []).filter(v => v.paid).reduce((a, v) => a + (+v.robux || 0), 0);
  saveLocal();
}
const escH = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = v => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/* ---------------- panel en vivo para papá (Netlify Functions) ---------------- */
const LIVE = /^https?:$/.test(location.protocol) && !/claude|localhost|127\.0\.0\.1/.test(location.hostname);
function track(t, data = {}) {
  if (!LIVE) return;
  const body = JSON.stringify({ t, vista: document.body.dataset.view, puntos: S.points, rp: S.settings.ratePts, rr: S.settings.rateRobux, ...data });
  try {
    if (t === 'pulso' && document.visibilityState !== 'visible' && navigator.sendBeacon) navigator.sendBeacon('/api/evento', new Blob([body], { type: 'application/json' }));
    else fetch('/api/evento', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: true }).catch(() => {});
  } catch {}
}
const EPOCH = 1;
const NUMS = ['points', 'earned', 'rounds', 'robux'];
async function syncCloud(push) {
  if (!LIVE) return;
  try {
    const prog = { epoch: EPOCH, points: S.points, earned: S.earned, rounds: S.rounds, robux: S.robux, levels: S.levels, racha: S.racha, lect: Object.fromEntries(Object.entries(S.lect || {}).map(([k, v]) => [k, v.ok])) };
    const r = await fetch('/api/progreso', push
      ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ progreso: prog }), keepalive: true }
      : { cache: 'no-store' });
    const d = await r.json(), p = d.progreso || {};
    let changed = false;
    if (p.epoch === EPOCH) {
      for (const k of NUMS) if ((p[k] || 0) > (S[k] || 0)) { S[k] = p[k]; changed = true; }
      for (const [k, v] of Object.entries(p.levels || {})) if (v > (S.levels[k] || 1)) { S.levels[k] = v; changed = true; }
      if (p.racha && p.racha.day && (!S.racha || p.racha.day > S.racha.day || (p.racha.day === S.racha.day && p.racha.n > S.racha.n))) { S.racha = p.racha; changed = true; }
      S.lect = S.lect || {};
      for (const [k, v] of Object.entries(p.lect || {})) if (!S.lect[k] || v > S.lect[k].ok) { const l = LEE.lecturas.find(x => x.id === k); if (l) { S.lect[k] = { ok: v, total: l.preguntas.length, at: S.lect[k]?.at || 0 }; changed = true; } }
    }
    if (d.config && (S.settings.ratePts !== d.config.rp || S.settings.rateRobux !== d.config.rr)) { S.settings.ratePts = d.config.rp; S.settings.rateRobux = d.config.rr; changed = true; }
    if (typeof d.pagado === 'number' && d.pagado !== S.robuxPaid) { S.robuxPaid = d.pagado; changed = true; }
    if (changed) { saveLocal(); refreshCounters(); }
    if (!push && (NUMS.some(k => (S[k] || 0) > (p[k] || 0)) || (S.racha && (!p.racha || S.racha.day > p.racha.day)))) syncCloud(true);
  } catch {}
}
function refreshCounters() {
  const el = $('#pts'); if (el) el.textContent = fmt(S.points);
  const g = $('#goal'); if (g) g.innerHTML = goalHTML();
  if (document.body.dataset.view === 'robux') viewRobux();
}
const opText = p => p.layout === 'column' || p.layout === 'inline' ? `${p.a} ${p.op} ${p.b}` : (p.story || p.ask || '').replace(/<[^>]+>/g, '');

const MARKERS = ['--azul', '--verde', '--naranja', '--rosa'];
const setMarker = () => document.documentElement.style.setProperty('--marker', `var(${MARKERS[S.markerIdx % MARKERS.length]})`);
setMarker();

const $ = s => document.querySelector(s);
const main = $('#main'), note = $('#note'), lunaImg = $('#lunaImg'), luna = $('#luna'), avatar = $('#avatar');
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => n.toLocaleString('es-MX');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const calmVideos = () => { if (reduced) document.querySelectorAll('video[autoplay]').forEach(v => { v.pause(); v.removeAttribute('autoplay'); }); };

/* ---------------- sound (synthesized, no files) ---------------- */
let ac;
const ctx = () => (ac ||= new (window.AudioContext || window.webkitAudioContext)());
function tone(f, t0, dur, type = 'sine', vol = .18, slide) {
  const c = ctx(), o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, c.currentTime + t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, c.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, c.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + t0 + .012);
  g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + t0 + dur);
  o.connect(g).connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + .05);
}
function noise(t0, dur, from, to, vol = .25) {
  const c = ctx(), len = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = b; f.type = 'bandpass'; f.Q.value = .8;
  f.frequency.setValueAtTime(from, c.currentTime + t0); f.frequency.exponentialRampToValueAtTime(to, c.currentTime + t0 + dur);
  g.gain.value = vol; s.connect(f).connect(g).connect(c.destination); s.start(c.currentTime + t0);
}
const SFX = {
  tap: () => tone(880, 0, .05, 'triangle', .07),
  stamp: () => { noise(0, .18, 400, 90, .5); tone(70, 0, .2, 'sine', .35, 45); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .12 + i * .075, .28, 'triangle', .16)),
  oops: () => { tone(330, 0, .16, 'sine', .14, 290); tone(262, .14, .26, 'sine', .14, 240); },
  flip: () => noise(0, .45, 3000, 700, .18),
  fanfare: () => [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, i === 5 ? .6 : .18, 'square', .07)),
  coins: () => [1319, 1568, 2093, 1568, 2093, 2637].forEach((f, i) => tone(f, i * .07, .2, 'triangle', .1)),
};
const sfx = n => { if (!S.settings.sound) return; try { SFX[n](); } catch {} };

/* ---------------- voice: papá's recordings, with the browser voice as fallback ---------------- */
const VOICE = {
  bienvenida: ['¡Hola, Iñigo! Soy Luna. ¿Listo para unos retos?'],
  empezar: ['¡Vamos! Concéntrate, tú puedes.'],
  correcto: ['¡Excelente!', '¡Muy bien pensado!', '¡Eso, Iñigo!', '¡Eres un crack!'],
  intenta: ['¡Casi! Vamos a pensarlo juntos.', 'No pasa nada, inténtalo otra vez.', 'Lee la pista y prueba de nuevo.'],
  solucion: ['Mira cómo se resuelve. La próxima te sale.'],
  racha: ['¡Tres seguidas! Estás en racha.'],
  ronda: ['¡Terminaste la ronda! Lo hiciste increíble.'],
  perfecta: ['¡Ronda perfecta! Luna está orgullosa de ti.'],
  nivel: ['¡Subiste de nivel!'],
  canje: ['¡Canjeaste Robux! Enséñale el vale a tus papás.'],
};
const missing = new Set();
let current;
function say(key) {
  if (!S.settings.voice) return;
  const lines = VOICE[key]; const i = rnd(0, lines.length - 1);
  const file = `assets/voz/${key}${lines.length > 1 ? '-' + (i + 1) : ''}.mp3`;
  const tts = () => {
    if (!S.settings.tts || !('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lines[i]);
    u.lang = 'es-MX'; u.rate = 1.02; u.pitch = 1.15;
    const es = speechSynthesis.getVoices().filter(v => v.lang.startsWith('es'));
    const female = /paulina|m[oó]nica|sabina|dalia|helena|laura|elvira|lupe|female|mujer|google español de estados unidos/i;
    const v = key === 'bienvenida'
      ? (es.find(v => v.lang === 'es-MX' && female.test(v.name)) || es.find(v => female.test(v.name)) || es.find(v => v.lang === 'es-MX') || es[0])
      : (es.find(v => v.lang === 'es-MX') || es[0]);
    if (key === 'bienvenida') u.pitch = 1.3;
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  };
  if (missing.has(file)) return tts();
  try { current?.pause(); } catch {}
  current = new Audio(file);
  current.addEventListener('error', () => { missing.add(file); tts(); }, { once: true });
  current.play().catch(() => {});
}

/* ---------------- problem generators ---------------- */
const digits = n => String(n).split('').reverse().map(Number); // [unidades, decenas, centenas]

function genSuma(L) {
  const add = Math.random() < .5;
  let a, b, tries = 0;
  for (;;) {
    tries++;
    if (L === 3) { a = rnd(120, 899); b = rnd(L === 3 && !add ? 101 : 35, add ? 999 - a : a - 11); }
    else { a = rnd(21, 89); b = add ? rnd(11, 99 - a) : rnd(11, a - 1); }
    if (b < 1) continue;
    const da = digits(a), db = digits(b);
    const carry = add ? (da[0] + (db[0] || 0) >= 10) : (da[0] < (db[0] || 0));
    if (L === 1 && carry) { if (tries < 200) continue; }
    if (L >= 2 && !carry) { if (tries < 200) continue; }
    if (add && a + b > 999) continue;
    break;
  }
  const da = digits(a), db = digits(b);
  if (add) {
    const c1 = da[0] + db[0] >= 10;
    return {
      topic: 'suma', layout: 'column', op: '+', a, b, answer: a + b,
      hints: [
        `Empieza por la derecha: suma las unidades, <b>${da[0]} + ${db[0]}</b>.${c1 ? ' Si te da 10 o más, escribe solo las unidades y <b>lleva 1</b> a la columna de las decenas.' : ''}`,
        `Ahora las decenas: <b>${da[1]} + ${db[1] || 0}${c1 ? ' + 1 que llevabas' : ''}</b>.${a > 99 ? ' Y al final, las centenas.' : ''} Escribe cada columna debajo de su columna.`,
      ],
      solution: `${a} + ${b} = <b>${a + b}</b>`,
    };
  }
  const borrow = da[0] < db[0];
  return {
    topic: 'suma', layout: 'column', op: '−', a, b, answer: a - b,
    hints: [
      borrow
        ? `Mira las unidades: ¿al <b>${da[0]}</b> le puedes quitar <b>${db[0]}</b>? No alcanza. Pídele prestada <b>una decena</b> al vecino: el ${da[0]} se convierte en <b>${da[0] + 10}</b>, y al vecino le queda uno menos.`
        : `Resta columna por columna, empezando por las unidades: <b>${da[0]} − ${db[0]}</b>.`,
      `Otra forma de pensarlo: cuenta hacia arriba desde <b>${b}</b> hasta <b>${a}</b>. Primero llega a la siguiente decena y luego salta de 10 en 10. ¿Cuánto avanzaste?`,
    ],
    solution: `${a} − ${b} = <b>${a - b}</b>`,
  };
}

function multHints(a, b) {
  const h2 = a === 9 || b === 9
    ? `Truco del 9: multiplica por 10 y luego quítale una vez el otro número. <b>${a === 9 ? b : a} × 10 − ${a === 9 ? b : a}</b>.`
    : a === 5 || b === 5
      ? `La tabla del 5 siempre termina en 0 o en 5. Es la mitad de <b>${a === 5 ? b : a} × 10</b>.`
      : `Si ya sabes cuánto es <b>${a} × ${b - 1}</b>, solo súmale <b>${a}</b> una vez más.`;
  const reps = Math.min(b, 5);
  return [
    `<b>${a} × ${b}</b> es sumar ${b} veces el ${a}: ${Array(reps).fill(a).join(' + ')}${b > 5 ? ' + …' : ''}`,
    h2,
  ];
}
function genMult(L) {
  if (L === 3) {
    let a = rnd(12, 49); if (a % 10 === 0) a += rnd(1, 9);
    const b = rnd(2, 6), t = Math.floor(a / 10) * 10, u = a % 10;
    return { topic: 'mult', layout: 'inline', op: '×', a, b, answer: a * b,
      hints: [`Rompe el <b>${a}</b> en dos pedazos fáciles: <b>${t}</b> y <b>${u}</b>.`, `Calcula <b>${t} × ${b}</b> y <b>${u} × ${b}</b>, y luego suma los dos resultados.`],
      solution: `${t} × ${b} = ${t * b}, ${u} × ${b} = ${u * b}, y ${t * b} + ${u * b} = <b>${a * b}</b>` };
  }
  let a = L === 1 ? pick([2, 3, 4, 5, 10]) : rnd(6, 9), b = rnd(2, 10);
  if (Math.random() < .4) [a, b] = [b, a];
  return { topic: 'mult', layout: 'inline', op: '×', a, b, answer: a * b, hints: multHints(a, b), solution: `${a} × ${b} = <b>${a * b}</b>` };
}

function genDiv(L) {
  let d, q;
  if (L === 1) { d = pick([2, 5, 10]); q = rnd(2, 10); }
  else if (L === 2) { d = rnd(3, 9); q = rnd(2, 10); }
  else { d = rnd(2, 5); q = rnd(11, 25); }
  const n = d * q;
  const h2 = L === 3
    ? `Separa el <b>${n}</b> en dos partes fáciles de repartir: <b>${d * 10}</b> y <b>${n - d * 10}</b>. Divide cada una entre ${d} y suma lo que te salió.`
    : `Cuenta de ${d} en ${d} hasta llegar a ${n}: ${d}, ${d * 2}, ${d * 3}… ¿Cuántos saltos diste?`;
  return { topic: 'div', layout: 'inline', op: '÷', a: n, b: d, answer: q,
    hints: [`¿Qué número multiplicado por <b>${d}</b> da <b>${n}</b>? Búscalo en la tabla del ${d}.`, h2],
    solution: `${d} × ${q} = ${n}, entonces ${n} ÷ ${d} = <b>${q}</b>` };
}

const ITEMS = [['un helado', 18], ['unas papitas', 15], ['un jugo', 14], ['una paleta', 9], ['un cuaderno', 32], ['una pelota para Luna', 27], ['croquetas para Luna', 45], ['unas estampas', 12]];
function genDinero(L) {
  if (L === 1) {
    const [it] = pick(ITEMS), have = pick([20, 50]), price = rnd(5, have - 3);
    return { story: `Iñigo tiene <b>$${have}</b> y compra ${it} de <b>$${price}</b>. ¿Cuánto cambio le dan?`, answer: have - price,
      hints: ['El cambio es lo que tienes <b>menos</b> lo que cuesta. Es una resta.', `Cuenta hacia arriba desde $${price} hasta $${have}, como hacen en la tienda.`],
      solution: `$${have} − $${price} = <b>$${have - price}</b>` };
  }
  if (L === 2) {
    const [i1, p1] = pick(ITEMS); let [i2, p2] = pick(ITEMS); if (i2 === i1) [i2, p2] = ITEMS[(ITEMS.findIndex(x => x[0] === i1) + 1) % ITEMS.length];
    const have = p1 + p2 > 50 ? 100 : pick([50, 100]);
    return { story: `Iñigo tiene <b>$${have}</b>. Compra ${i1} de <b>$${p1}</b> y ${i2} de <b>$${p2}</b>. ¿Cuánto le sobra?`, answer: have - p1 - p2,
      hints: ['Primero junta lo que cuestan las dos cosas: eso es lo que gasta.', `Ahora quita lo que gastó a los $${have} que tenía.`],
      solution: `$${p1} + $${p2} = $${p1 + p2}, y $${have} − $${p1 + p2} = <b>$${have - p1 - p2}</b>` };
  }
  const price = rnd(6, 18), n = rnd(3, 5), have = pick([100, 200].filter(h => h > price * n));
  return { story: `Una paleta cuesta <b>$${price}</b>. Iñigo compra <b>${n}</b> paletas y paga con <b>$${have}</b>. ¿Cuánto cambio le dan?`, answer: have - price * n,
    hints: [`Primero, ¿cuánto cuestan ${n} paletas? Se repite $${price} ${n} veces: es una multiplicación.`, `Con el total, haz la resta: $${have} menos lo que gastó.`],
    solution: `${n} × $${price} = $${price * n}, y $${have} − $${price * n} = <b>$${have - price * n}</b>` };
}
function genHistoria(L) {
  const k = pick(['mult', 'div', 'add']);
  const big = L >= 2;
  if (k === 'mult') {
    const p = rnd(2, big ? 9 : 5), c = rnd(2, big ? 9 : 5);
    return { story: `Luna tiene <b>${p}</b> platos con <b>${c}</b> croquetas cada uno. ¿Cuántas croquetas hay en total?`, answer: p * c,
      hints: ['¿Las cosas se juntan, se quitan, se repiten o se reparten? Eso te dice qué operación usar.', `Aquí se repiten ${c} croquetas en ${p} platos: es <b>${p} × ${c}</b>.`],
      solution: `${p} × ${c} = <b>${p * c}</b> croquetas` };
  }
  if (k === 'div') {
    const g = rnd(2, big ? 8 : 5), e = rnd(2, big ? 9 : 5);
    return { story: `Iñigo tiene <b>${g * e}</b> estampas y las pega en <b>${g}</b> páginas, las mismas en cada una. ¿Cuántas van en cada página?`, answer: e,
      hints: ['¿Las cosas se juntan, se quitan, se repiten o se reparten? Eso te dice qué operación usar.', `Se reparten ${g * e} estampas en ${g} páginas: es <b>${g * e} ÷ ${g}</b>. Piensa: ¿qué número por ${g} da ${g * e}?`],
      solution: `${g * e} ÷ ${g} = <b>${e}</b> estampas` };
  }
  const a = rnd(big ? 120 : 25, big ? 480 : 60), b = rnd(big ? 45 : 12, big ? 350 : 35);
  return { story: `En su juego de Roblox, Iñigo tenía <b>${a}</b> monedas y ganó <b>${b}</b> más. ¿Cuántas tiene ahora?`, answer: a + b,
    hints: ['¿Las cosas se juntan, se quitan, se repiten o se reparten? Eso te dice qué operación usar.', `Las monedas se juntan: es <b>${a} + ${b}</b>. Escríbela en columna y empieza por las unidades.`],
    solution: `${a} + ${b} = <b>${a + b}</b> monedas` };
}
function clockSVG(h, m) {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  let ticks = '';
  for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; ticks += `<text x="${100 + 70 * Math.sin(a)}" y="${100 - 70 * Math.cos(a) + 9}" text-anchor="middle" font-family="Shantell, sans-serif" font-weight="700" font-size="24" fill="#1f2b38">${i}</text>`; }
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 88 : 84; ticks += `<line x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + 92 * Math.sin(a)}" y2="${100 - 92 * Math.cos(a)}" stroke="#1f2b38" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
  return `<svg class="figure" viewBox="0 0 200 200" role="img" aria-label="Un reloj de manecillas"><circle cx="100" cy="100" r="96" fill="#fff" stroke="var(--marker)" stroke-width="6"/>${ticks}
  <line x1="100" y1="100" x2="100" y2="52" stroke="#1f2b38" stroke-width="8" stroke-linecap="round" transform="rotate(${ha} 100 100)"/>
  <line x1="100" y1="100" x2="100" y2="22" stroke="var(--marker)" stroke-width="5" stroke-linecap="round" transform="rotate(${ma} 100 100)"/>
  <circle cx="100" cy="100" r="7" fill="#1f2b38"/></svg>`;
}
const hm = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
function genReloj(L) {
  const h = rnd(1, 12), m = L === 1 ? pick([0, 30]) : L === 2 ? pick([0, 15, 30, 45]) : rnd(0, 11) * 5;
  const right = hm(h, m), opts = new Set([right]);
  const cand = [hm(m === 0 ? 12 : Math.max(1, Math.round(m / 5)), (h % 12) * 5), hm(h % 12 + 1, m), hm(h === 1 ? 12 : h - 1, m), hm(h, (m + 15) % 60), hm(h, (m + 30) % 60), hm(h % 12 + 1, (m + 5) % 60)];
  for (const c of shuffle(cand)) { if (opts.size >= 4) break; opts.add(c); }
  return { layout: 'figure', figure: clockSVG(h, m), ask: '¿Qué hora marca el reloj?', choices: shuffle([...opts]), answer: right,
    hints: ['La manecilla <b>corta y gruesa</b> marca la hora. La <b>larga</b> marca los minutos.', 'Cada número por el que pasa la manecilla larga vale <b>5 minutos</b>: en el 3 son 15, en el 6 son 30, en el 9 son 45. Si la corta está entre dos números, la hora es el número más chico.'],
    solution: `La corta está en el ${h} y la larga marca ${m} minutos: son las <b>${right}</b>` };
}
function fracSVG(n, d) {
  if (d <= 6 && Math.random() < .6) {
    let s = '';
    for (let i = 0; i < d; i++) {
      const a0 = (i / d) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2;
      const x0 = 100 + 88 * Math.cos(a0), y0 = 100 + 88 * Math.sin(a0), x1 = 100 + 88 * Math.cos(a1), y1 = 100 + 88 * Math.sin(a1);
      s += `<path d="M100 100 L${x0} ${y0} A88 88 0 ${1 / d > .5 ? 1 : 0} 1 ${x1} ${y1} Z" fill="${i < n ? 'var(--marker)' : '#fff'}" stroke="#1f2b38" stroke-width="3" stroke-linejoin="round"/>`;
    }
    return `<svg class="figure" viewBox="0 0 200 200" role="img" aria-label="Un círculo dividido en partes">${s}</svg>`;
  }
  let s = ''; const w = 280 / d;
  for (let i = 0; i < d; i++) s += `<rect x="${10 + i * w}" y="30" width="${w}" height="80" fill="${i < n ? 'var(--marker)' : '#fff'}" stroke="#1f2b38" stroke-width="3"/>`;
  return `<svg class="figure" style="width:min(340px,80vw)" viewBox="0 0 300 140" role="img" aria-label="Una barra dividida en partes">${s}</svg>`;
}
function genFraccion(L) {
  const d = L === 1 ? pick([2, 3, 4]) : L === 2 ? pick([3, 4, 5, 6, 8]) : pick([5, 6, 8, 10]);
  const n = rnd(1, d - 1), right = `${n}/${d}`;
  const opts = new Set([right]);
  for (const c of shuffle([`${d - n}/${d}`, `${n}/${d + 1}`, `${d}/${n}`, `${n + 1}/${d}`, `${Math.max(1, n - 1)}/${d}`])) { if (opts.size >= 4) break; opts.add(c); }
  return { layout: 'figure', figure: fracSVG(n, d), ask: '¿Qué fracción está pintada?', choices: shuffle([...opts]), answer: right,
    hints: ['Abajo va en cuántas partes <b>iguales</b> está dividida la figura. Arriba, cuántas partes están <b>pintadas</b>.', 'Cuenta despacio con el dedo: primero todas las partes, luego solo las de color.'],
    solution: `Hay ${d} partes y ${n} pintada${n > 1 ? 's' : ''}: <b>${right}</b>` };
}

/* ---------------- inglés ---------------- */
// [inglés, español, cómo se pronuncia]
const VOCAB = {
  Colores: [['red', 'rojo', 'red'], ['blue', 'azul', 'blu'], ['green', 'verde', 'grin'], ['yellow', 'amarillo', 'yélou'], ['orange', 'naranja', 'óranch'], ['pink', 'rosa', 'pink'], ['black', 'negro', 'blak'], ['white', 'blanco', 'uáit'], ['brown', 'café', 'bráun'], ['gray', 'gris', 'grei']],
  'Números': [['one', 'uno', 'uan'], ['two', 'dos', 'tu'], ['three', 'tres', 'zri'], ['four', 'cuatro', 'for'], ['five', 'cinco', 'fáiv'], ['six', 'seis', 'six'], ['seven', 'siete', 'séven'], ['eight', 'ocho', 'éit'], ['nine', 'nueve', 'náin'], ['ten', 'diez', 'ten'], ['eleven', 'once', 'iléven'], ['twelve', 'doce', 'tuélv']],
  Animales: [['dog', 'perro', 'dog'], ['cat', 'gato', 'kat'], ['bird', 'pájaro', 'berd'], ['fish', 'pez', 'fish'], ['horse', 'caballo', 'jors'], ['cow', 'vaca', 'káu'], ['pig', 'cerdo', 'pig'], ['duck', 'pato', 'dak'], ['rabbit', 'conejo', 'rábit'], ['lion', 'león', 'láion'], ['monkey', 'mono', 'mánki'], ['bear', 'oso', 'ber'], ['frog', 'rana', 'frog'], ['mouse', 'ratón', 'máus']],
  Familia: [['mom', 'mamá', 'mom'], ['dad', 'papá', 'dad'], ['brother', 'hermano', 'bróder'], ['sister', 'hermana', 'síster'], ['grandma', 'abuela', 'granma'], ['grandpa', 'abuelo', 'granpa'], ['baby', 'bebé', 'béibi'], ['family', 'familia', 'fámili']],
  Cuerpo: [['head', 'cabeza', 'jed'], ['eyes', 'ojos', 'áis'], ['nose', 'nariz', 'nóus'], ['mouth', 'boca', 'máuz'], ['ears', 'orejas', 'íers'], ['hands', 'manos', 'jands'], ['feet', 'pies', 'fit'], ['hair', 'cabello', 'jer']],
  Comida: [['apple', 'manzana', 'ápol'], ['banana', 'plátano', 'banána'], ['milk', 'leche', 'milk'], ['water', 'agua', 'uóter'], ['bread', 'pan', 'bred'], ['egg', 'huevo', 'eg'], ['cheese', 'queso', 'chíis'], ['cookie', 'galleta', 'kúki']],
  Escuela: [['book', 'libro', 'buk'], ['pencil', 'lápiz', 'pénsil'], ['school', 'escuela', 'skul'], ['teacher', 'maestra', 'tícher'], ['friend', 'amigo', 'frend'], ['backpack', 'mochila', 'bákpak'], ['desk', 'pupitre', 'desk']],
  'Días': [['Monday', 'lunes', 'mándei'], ['Tuesday', 'martes', 'tiúsdei'], ['Wednesday', 'miércoles', 'uénsdei'], ['Thursday', 'jueves', 'zérsdei'], ['Friday', 'viernes', 'fráidei'], ['Saturday', 'sábado', 'sáturdei'], ['Sunday', 'domingo', 'sándei']],
  Frases: [['Good morning', 'Buenos días', 'gud mórning'], ['Good night', 'Buenas noches', 'gud náit'], ['Thank you', 'Gracias', 'zank iú'], ['Please', 'Por favor', 'plis'], ['Hello', 'Hola', 'jelóu'], ['Goodbye', 'Adiós', 'gud bái'], ['How are you?', '¿Cómo estás?', 'jáu ar iú'], ['I am fine', 'Estoy bien', 'ái am fáin'], ["I'm sorry", 'Lo siento', 'áim sóri'], ['I love you', 'Te quiero', 'ái lov iú']],
};
const CAT_ES = { Colores: 'un color', 'Números': 'un número', Animales: 'un animal', Familia: 'alguien de la familia', Cuerpo: 'una parte del cuerpo', Comida: 'algo de comer', Escuela: 'algo de la escuela', 'Días': 'un día de la semana', Frases: 'una frase' };
const SWATCH = { red: '#e0312b', blue: '#1d6fe0', green: '#14975a', yellow: '#ffd23f', orange: '#f07a12', pink: '#f28cc0', black: '#1f2b38', white: '#ffffff', brown: '#8a5a2b', gray: '#9aa5b1' };
const CATS = { 1: ['Colores', 'Números', 'Animales'], 2: ['Colores', 'Números', 'Animales', 'Familia', 'Cuerpo', 'Comida', 'Escuela', 'Días'], 3: ['Familia', 'Cuerpo', 'Comida', 'Escuela', 'Días', 'Animales', 'Frases'] };
const canSpeak = () => 'speechSynthesis' in window && speechSynthesis.getVoices().some(v => v.lang.startsWith('en'));
const EN_CLIPS = new Set('red blue green yellow orange pink black white brown gray one two three four five six seven eight nine ten eleven twelve dog cat bird fish horse cow pig duck rabbit lion monkey bear frog mouse mom dad brother sister grandma grandpa baby family head eyes nose mouth ears hands feet hair apple banana milk water bread egg cheese cookie book pencil school teacher friend backpack desk monday tuesday wednesday thursday friday saturday sunday good-morning good-night thank-you please hello goodbye how-are-you i-am-fine i-m-sorry i-love-you brave curious planet thunder explore puzzle whisper giant journey island rainbow discover invent ocean strong friendly treasure volcano honest careful adventure butterfly library mountain delicious imagine castle share galaxy rocket'.split(' '));
let enAudio = null;
function speakEn(text) {
  const slug = String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (EN_CLIPS.has(slug)) {
    try { speechSynthesis?.cancel(); } catch {}
    if (enAudio) enAudio.pause();
    enAudio = new Audio(`assets/en/${slug}.mp3`);
    enAudio.play().catch(() => speakTTS(text));
    return;
  }
  speakTTS(text);
}
function speakTTS(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .82;
  const v = speechSynthesis.getVoices().find(v => v.lang === 'en-US') || speechSynthesis.getVoices().find(v => v.lang.startsWith('en'));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const listenBtn = w => `<button type="button" class="listen" data-act="listen" data-w="${escH(w)}">${icon('vol')} Escuchar</button>`;
function genIngles(L) {
  const cat = pick(CATS[L] || CATS[1]);
  const words = VOCAB[cat], [en, es, pr] = pick(words);
  const others = n => shuffle(words.filter(w => w[0] !== en)).slice(0, n);
  const kinds = ['es-en', 'en-es'];
  if (cat === 'Colores') kinds.push('color', 'color');
  if (cat === 'Números' && VOCAB['Números'].findIndex(w => w[0] === en) < 10) kinds.push('count', 'count');
  if (L >= 2) kinds.push('listen');
  if (L >= 3 && cat !== 'Frases') kinds.push('write', 'write');
  const kind = pick(kinds);
  const sub = `Inglés · ${cat}`;
  const sol = `«${es}» en inglés es <b>${en}</b>. Se dice «${pr}».`;
  const firstEn = `Empieza con la letra <b>${en[0].toUpperCase()}</b> y se dice más o menos «${pr}».`;
  const base = { sub, speak: en, solution: sol };
  if (kind === 'write') {
    return { ...base, layout: 'text', label: 'Inglés', ask: `Escribe en inglés: «${es}»`, answer: en, accepts: [norm(en)],
      hints: [`Es ${CAT_ES[cat]}. ${firstEn}`, `Tiene ${en.length} letras: <b>${escH(en.slice(0, 2))}</b>…`] };
  }
  if (kind === 'en-es' || kind === 'listen') {
    const choices = shuffle([es, ...others(3).map(w => w[1])]);
    return { ...base, layout: 'figure', answer: es, choices,
      ask: kind === 'listen' ? 'Escucha y elige qué significa:' : `¿Qué significa «${en}»?`,
      figure: listenBtn(en), autoplay: kind === 'listen',
      hints: [`Es ${CAT_ES[cat]}. Escúchala otra vez con el botón.`, `En español empieza con <b>${es[0].toUpperCase()}</b>.`] };
  }
  if (kind === 'color') {
    const ink = en === 'white' ? '#c3ccd6' : 'none';
    return { ...base, layout: 'figure', answer: en, choices: shuffle([en, ...others(3).map(w => w[0])]),
      ask: 'What color is this? ¿De qué color es?',
      figure: `<svg class="figure" viewBox="0 0 200 200" role="img" aria-label="Un círculo de color"><circle cx="100" cy="100" r="84" fill="${SWATCH[en]}" stroke="${ink === 'none' ? '#1f2b38' : ink}" stroke-width="4"/></svg>`,
      hints: [`Primero piensa cómo se llama en español. Luego búscalo en inglés.`, `Es <b>${es}</b>. ${firstEn}`] };
  }
  if (kind === 'count') {
    const n = VOCAB['Números'].findIndex(w => w[0] === en) + 1;
    let dots = '';
    for (let i = 0; i < n; i++) dots += `<circle cx="${30 + (i % 5) * 46}" cy="${40 + Math.floor(i / 5) * 56}" r="18" fill="var(--marker)"/>`;
    return { ...base, layout: 'figure', answer: en, choices: shuffle([en, ...others(3).map(w => w[0])]),
      ask: 'How many? ¿Cuántas bolitas hay?',
      figure: `<svg class="figure" style="width:min(300px,75vw)" viewBox="0 0 240 ${n > 5 ? 130 : 80}" role="img" aria-label="Bolitas para contar">${dots}</svg>`,
      hints: ['Primero cuéntalas en español, despacio, con el dedo.', `Son ${n}. En inglés empieza con <b>${en[0].toUpperCase()}</b>.`] };
  }
  return { ...base, layout: 'figure', answer: en, choices: shuffle([en, ...others(3).map(w => w[0])]),
    ask: `¿Cómo se dice «${es}» en inglés?`, figure: '',
    hints: [`Es ${CAT_ES[cat]}. Toca las opciones en voz alta y piensa cuál suena conocida.`, firstEn] };
}

function genProb(L) {
  const p = pick([genDinero, genHistoria, genReloj, genFraccion])(L);
  p.topic = 'prob'; p.layout ||= 'story';
  return p;
}
const TOPICS = {
  suma: { name: 'Sumas y restas', sub: 'Con y sin llevar, en columna', sym: '+', c: 'var(--azul)', gen: genSuma },
  mult: { name: 'Tablas de multiplicar', sub: 'Del 2 al 10, y luego más grandes', sym: '×', c: 'var(--verde)', gen: genMult },
  div: { name: 'División', sub: 'Repartos exactos', sym: '÷', c: 'var(--naranja)', gen: genDiv },
  prob: { name: 'Problemas', sub: 'Dinero, reloj, fracciones y Luna', sym: '?', c: 'var(--rosa)', gen: genProb },
  mix: { name: 'Reto sorpresa', sub: 'Un poco de todo', sym: '+×', c: 'var(--ink)', gen: null },
  punt: { name: 'Puntuación', sub: 'Acentos, puntos, comas y signos', sym: '.,', c: '#c2362b', gen: genPunt },
  ingles: { name: 'Inglés', sub: 'Colores, números, animales, familia y frases', sym: 'Aa', c: 'var(--turquesa)', gen: genIngles },
  datos: { name: 'Mis datos', sub: 'Dónde vives, tus papás, tu escuela', sym: '?', c: 'var(--rosa)', gen: null },
};

/* ---------------- round ---------------- */
const ROUND = 10;
let R = null; // current round
const misDatos = () => (S.settings.datos || []).filter(d => d.q.trim() && d.a.trim());
function genDato({ q, a }) {
  const opts = a.split('/').map(x => x.trim()).filter(Boolean), main = opts[0];
  const words = main.split(/\s+/), letters = main.replace(/\s/g, '').length;
  return {
    layout: 'text', priv: true, label: 'Mis datos', ask: q, answer: main, accepts: opts.map(norm),
    hints: [
      `Empieza con <b>${escH(main[0].toUpperCase())}</b> y tiene ${words.length === 1 ? `${letters} ${/^\d+$/.test(main) ? 'números' : 'letras'}` : `${words.length} palabras`}.`,
      words.length > 1 ? `La primera palabra es <b>${escH(words[0])}</b>. ¿Cómo sigue?` : `Así empieza: <b>${escH(main.slice(0, Math.ceil(main.length / 2)))}…</b>`,
    ],
    solution: `<b>${escH(main)}</b>. ¡Apréndetelo de memoria!`,
  };
}
function newRound(topic) {
  track('ronda', { tema: TOPICS[topic].name, nivel: topic === 'mix' ? null : S.levels[topic] });
  R = { topic, i: 0, results: [], earned: 0, streak: 0, firstTry: 0, p: null, input: '', attempts: 0, locked: false, total: ROUND };
  if (topic === 'datos') { R.queue = shuffle(misDatos().slice()); R.total = R.queue.length; }
  nextProblem();
}
function nextProblem() {
  const t = R.exam ? R.plan[R.i] : R.topic === 'mix' ? pick(['suma', 'mult', 'div', 'prob']) : R.topic;
  R.p = t === 'datos' ? genDato(R.queue[R.i]) : TOPICS[t].gen(S.levels[t]); R.p.topic = t;
  R.input = ''; R.attempts = 0; R.locked = false; R.cells = null;
  if (R.p.layout === 'column') {
    const la = String(R.p.a).length, lb = String(R.p.b).length;
    const n = R.p.op === '+' ? Math.max(la, lb) + 1 : la;
    R.cells = Array(n).fill(''); R.cur = n - 1;
  }
}

/* ---------------- views ---------------- */
function setNote(html, lead) {
  note.classList.remove('pop'); void note.offsetWidth;
  note.innerHTML = html ? `${lead ? `<span class="lead">${lead}</span>` : ''}${html}` : '';
  if (html) note.classList.add('pop');
}
function points() { return `<span class="chip" aria-label="${S.points} puntos">${icon('star')}<span id="pts">${fmt(S.points)}</span> pts</span>`; }
function soundBtn() { return `<button class="iconbtn" data-act="sound" aria-label="${S.settings.sound ? 'Quitar sonido' : 'Poner sonido'}" aria-pressed="${S.settings.sound}">${icon(S.settings.sound ? 'vol' : 'mute')}</button>`; }
function renderTools() {
  $('#tools').innerHTML = `<button class="endbtn" data-act="jornada">${icon('flag')}<span>Terminar jornada</span></button>${points()}<button class="iconbtn" data-act="robux" aria-label="Mis Robux">${icon('gift')}</button>${soundBtn()}<button class="iconbtn" data-act="parent" aria-label="Zona de papás">${icon('lock')}</button>`;
}
const homeEl = $('#home'), deskEl = $('#desk');
function show(view) {
  document.body.dataset.view = view;
  const home = view === 'home';
  homeEl.hidden = !home; deskEl.hidden = home;
  window.scrollTo({ top: 0 });
}
const FACES = { suma: '47 + 38', mult: '7 × 8', div: '56 ÷ 7', prob: '$50 − $18', ingles: 'dog = perro', mix: '+ − × ÷' };


/* ---------------- palabras del día ---------------- */
// [palabra, cómo se dice, qué significa, ejemplo en inglés, ejemplo en español]
const WORDS_EN = [
  ['brave', 'bréiv', 'valiente', 'Luna is a brave dog.', 'Luna es una perrita valiente.'],
  ['curious', 'kiúrios', 'curioso', 'I am curious about space.', 'Tengo curiosidad por el espacio.'],
  ['planet', 'plánet', 'planeta', 'Mars is a red planet.', 'Marte es un planeta rojo.'],
  ['thunder', 'zánder', 'trueno', 'The thunder is very loud.', 'El trueno suena muy fuerte.'],
  ['explore', 'eksplór', 'explorar', 'Let\'s explore the park.', 'Vamos a explorar el parque.'],
  ['puzzle', 'pásol', 'rompecabezas', 'This puzzle is hard.', 'Este rompecabezas está difícil.'],
  ['whisper', 'uísper', 'susurrar', 'Please whisper in the library.', 'Por favor susurra en la biblioteca.'],
  ['giant', 'yáiant', 'gigante', 'A giant dinosaur lived here.', 'Aquí vivió un dinosaurio gigante.'],
  ['journey', 'yérni', 'viaje', 'The journey to the moon is long.', 'El viaje a la luna es largo.'],
  ['island', 'áiland', 'isla', 'We swam to the island.', 'Nadamos hasta la isla.'],
  ['rainbow', 'réinbou', 'arcoíris', 'Look at the rainbow!', '¡Mira el arcoíris!'],
  ['discover', 'diskáver', 'descubrir', 'Scientists discover new fossils.', 'Los científicos descubren fósiles nuevos.'],
  ['invent', 'invént', 'inventar', 'I want to invent a robot.', 'Quiero inventar un robot.'],
  ['ocean', 'óushan', 'océano', 'The ocean is very deep.', 'El océano es muy profundo.'],
  ['strong', 'strong', 'fuerte', 'My dad is strong.', 'Mi papá es fuerte.'],
  ['friendly', 'fréndli', 'amigable', 'Luna is very friendly.', 'Luna es muy amigable.'],
  ['treasure', 'tréshur', 'tesoro', 'We found a treasure map.', 'Encontramos un mapa del tesoro.'],
  ['volcano', 'volkéino', 'volcán', 'The volcano is sleeping.', 'El volcán está dormido.'],
  ['honest', 'ónest', 'honesto', 'Always be honest.', 'Siempre sé honesto.'],
  ['careful', 'kérful', 'cuidadoso', 'Be careful with the stairs.', 'Ten cuidado con las escaleras.'],
  ['adventure', 'advénchur', 'aventura', 'Every day is an adventure.', 'Cada día es una aventura.'],
  ['butterfly', 'báterflai', 'mariposa', 'A butterfly is on the flower.', 'Hay una mariposa en la flor.'],
  ['library', 'láibreri', 'biblioteca', 'I read books at the library.', 'Leo libros en la biblioteca.'],
  ['mountain', 'máuntin', 'montaña', 'The mountain has snow.', 'La montaña tiene nieve.'],
  ['delicious', 'delíshos', 'delicioso', 'This pizza is delicious.', 'Esta pizza está deliciosa.'],
  ['imagine', 'imáyin', 'imaginar', 'Imagine you can fly.', 'Imagina que puedes volar.'],
  ['castle', 'kásol', 'castillo', 'The king lives in a castle.', 'El rey vive en un castillo.'],
  ['share', 'sher', 'compartir', 'I share my toys.', 'Comparto mis juguetes.'],
  ['galaxy', 'gálaksi', 'galaxia', 'We live in a galaxy.', 'Vivimos en una galaxia.'],
  ['rocket', 'róket', 'cohete', 'The rocket goes to space.', 'El cohete va al espacio.'],
];
// [palabra, tipo, qué significa, ejemplo]
const WORDS_ES = [
  ['Asombro', 'sustantivo', 'Lo que sientes cuando algo te sorprende muchísimo.', 'Vimos el volcán con asombro.'],
  ['Constelación', 'sustantivo', 'Un grupo de estrellas que forman un dibujo en el cielo.', 'Orión es una constelación.'],
  ['Paciencia', 'sustantivo', 'Saber esperar sin enojarte.', 'Con paciencia resolví la resta.'],
  ['Gratitud', 'sustantivo', 'Sentirte agradecido por lo que tienes.', 'Siento gratitud por mi familia.'],
  ['Perseverar', 'verbo', 'Seguir intentando aunque algo sea difícil.', 'Si perseveras, te va a salir.'],
  ['Diminuto', 'adjetivo', 'Muy, muy pequeño.', 'La hormiga es diminuta.'],
  ['Colosal', 'adjetivo', 'Enorme, gigantesco.', 'El dinosaurio era colosal.'],
  ['Horizonte', 'sustantivo', 'La línea donde parece que el cielo toca la tierra o el mar.', 'El sol se oculta en el horizonte.'],
  ['Brújula', 'sustantivo', 'Aparato que siempre apunta al norte y ayuda a no perderse.', 'El explorador usó su brújula.'],
  ['Generoso', 'adjetivo', 'Que comparte con los demás.', 'Fui generoso y presté mi lápiz.'],
  ['Relámpago', 'sustantivo', 'La luz muy fuerte que aparece en el cielo durante una tormenta.', 'Primero vimos el relámpago y luego oímos el trueno.'],
  ['Sigiloso', 'adjetivo', 'Que se mueve sin hacer ruido.', 'El gato es sigiloso.'],
  ['Astuto', 'adjetivo', 'Listo para encontrar soluciones.', 'El zorro es astuto.'],
  ['Frágil', 'adjetivo', 'Que se rompe fácilmente.', 'El huevo es frágil.'],
  ['Deslumbrante', 'adjetivo', 'Tan brillante que casi no puedes verlo.', 'El sol estaba deslumbrante.'],
  ['Ingenio', 'sustantivo', 'La habilidad de inventar o resolver cosas con creatividad.', 'Con ingenio armó un robot de cartón.'],
  ['Empatía', 'sustantivo', 'Entender cómo se siente otra persona.', 'Tuve empatía con mi amigo triste.'],
  ['Órbita', 'sustantivo', 'El camino que sigue un planeta alrededor de una estrella.', 'La Tierra da una órbita al Sol cada año.'],
  ['Migración', 'sustantivo', 'Cuando los animales viajan lejos según la época del año.', 'Las ballenas pasan por Baja California en su migración.'],
  ['Explorar', 'verbo', 'Recorrer un lugar para conocerlo.', 'Vamos a explorar el museo.'],
  ['Travieso', 'adjetivo', 'Que hace bromas o pequeñas maldades.', 'Luna es traviesa con los calcetines.'],
  ['Eco', 'sustantivo', 'Un sonido que rebota y se vuelve a escuchar.', 'Gritamos en la cueva y escuchamos el eco.'],
  ['Crepúsculo', 'sustantivo', 'La luz suave cuando el sol se está ocultando.', 'En el crepúsculo el cielo se pone naranja.'],
  ['Honesto', 'adjetivo', 'Que dice la verdad.', 'Ser honesto genera confianza.'],
  ['Nutritivo', 'adjetivo', 'Que le da a tu cuerpo lo que necesita para crecer.', 'La fruta es nutritiva.'],
  ['Fósil', 'sustantivo', 'Restos de un ser vivo muy antiguo que se volvieron piedra.', 'Encontraron un fósil de dinosaurio.'],
  ['Lealtad', 'sustantivo', 'Ser fiel a tus amigos y tu familia.', 'Los perros tienen mucha lealtad.'],
  ['Murmurar', 'verbo', 'Hablar muy bajito.', 'Murmuró un secreto.'],
  ['Cosecha', 'sustantivo', 'Cuando se recogen los frutos del campo.', 'La cosecha de fresas fue grande.'],
  ['Respeto', 'sustantivo', 'Tratar bien a los demás y a sus cosas.', 'El respeto hace mejores amigos.'],
];
const dayIndex = () => { const d = new Date(); return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); };
function wordsHTML() {
  const di = dayIndex(), en = WORDS_EN[di % WORDS_EN.length], es = WORDS_ES[(di * 7 + 3) % WORDS_ES.length];
  return `<div class="words">
    <article class="word"><p class="word__k">Word of the day · Inglés</p>
      <div class="word__h"><b>${en[0]}</b><button type="button" class="word__say" data-act="listen" data-w="${escH(en[0])}" aria-label="Escuchar ${escH(en[0])}">${icon('vol')}</button></div>
      <p class="word__m">Se dice «${en[1]}» · significa <b>${en[2]}</b></p>
      <p class="word__e">${escH(en[3])} <span>${escH(en[4])}</span></p></article>
    <article class="word"><p class="word__k">Palabra del día · Español</p>
      <div class="word__h"><b>${es[0]}</b><em>${es[1]}</em></div>
      <p class="word__m">${escH(es[2])}</p>
      <p class="word__e">«${escH(es[3])}»</p></article>
  </div>`;
}

const isFriday = () => new Date().getDay() === 5;
const robuxOwe = () => { const t = Math.floor(S.robux || 0); return Math.max(0, t - Math.min(t, S.robuxPaid || 0)); };
const fridayNote = () => `<p class="viernes ${isFriday() ? 'hoy' : ''}">${icon('gift')}<span>${isFriday() ? '¡Hoy es viernes! En la tarde o noche te entregan tus Robux.' : 'Los Robux se entregan los <b>viernes por la tarde o noche</b>.'}</span></p>`;
function goalHTML() {
  const e = S.earned || 0, lvl = Math.floor(Math.sqrt(e / 50)) + 1, base = 50 * (lvl - 1) ** 2, next = 50 * lvl ** 2;
  const pct = Math.max(2, Math.min(100, (e - base) / (next - base) * 100));
  return `<div class="goalcard__row"><b>Nivel ${lvl}</b><small>Te faltan ${fmt(next - e)} puntos para el nivel ${lvl + 1}</small></div>
    <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}" aria-label="Avance al siguiente nivel"><span style="width:calc(${pct}% - 6px)"></span></div>
    <div class="goalcard__rb">${icon('gift')}<span><b>${fmt(robuxOwe())}</b> Robux te llegan este viernes</span><span class="muted">${fmt(Math.floor(S.robux || 0))} ganados desde que empezaste</span></div>
    ${rachaHTML()}
    ${avanceHTML(false)}
    ${fridayNote()}`;
}


/* ---------------- cuánto ha avanzado, en cosas que se pueden imaginar ---------------- */
// Cada punto ganado = 1 metro caminando en línea recta.
const METAS = [
  [105, 'una cancha de futbol', '⚽'],
  [330, 'subir la Torre Eiffel', '🗼'],
  [828, 'subir el edificio más alto del mundo', '🏙️'],
  [8849, 'subir el monte Everest', '🏔️'],
  [20000, 'ir de Tijuana a Rosarito (más o menos)', '🏖️'],
  [42195, 'correr un maratón completo', '🏃'],
  [100000, 'ir de Tijuana a Ensenada', '🐋'],
  [180000, 'ir de Tijuana a Mexicali', '🌵'],
  [1000000, 'cruzar casi toda la península de Baja California', '🗺️'],
];
const km = m => m >= 1000 ? `${(m / 1000).toLocaleString('es-MX', { maximumFractionDigits: 1 })} km` : `${fmt(m)} metros`;
function avanceHTML(big) {
  const m = Math.floor(S.earned || 0);
  const hechas = METAS.filter(x => m >= x[0]), sig = METAS.find(x => m < x[0]);
  const ult = hechas[hechas.length - 1];
  const prev = ult ? ult[0] : 0, pct = sig ? Math.max(3, Math.min(100, (m - prev) / (sig[0] - prev) * 100)) : 100;
  const canchas = Math.floor(m / 105);
  return `<div class="avance ${big ? 'big' : ''}">
    <p class="avance__t">🚶 Si cada punto que has ganado fuera un metro caminando en línea recta, ya llevas <b>${km(m)}</b>${canchas >= 2 ? `: ¡como cruzar <b>${fmt(canchas)} canchas de futbol</b> seguidas!` : '.'}</p>
    ${ult ? `<p class="avance__ok">${ult[2]} Ya alcanzaste para ${ult[1]}.</p>` : ''}
    ${sig ? `<div class="avance__bar"><span style="width:${pct}%"></span></div><p class="avance__sig">Siguiente meta: ${sig[2]} <b>${sig[1]}</b> (${km(sig[0])}). Te faltan ${km(sig[0] - m)}.</p>` : '<p class="avance__sig">¡Llegaste a la meta más lejana!</p>'}
    ${big ? `<ul class="avance__metas">${METAS.map(x => `<li class="${m >= x[0] ? 'ok' : ''}"><span>${x[2]}</span>${x[1]}<em>${km(x[0])}</em></li>`).join('')}</ul>` : ''}
  </div>`;
}

/* ---------------- puntos por actividades en casa ---------------- */
const CASA = [
  ['cama', 'Tender mi cama', '🛏️'],
  ['luna', 'Revisar si Luna tiene agua y comida', '🐶'],
  ['dientes', 'Lavarme los dientes', '🪥'],
  ['ayuda', 'Preguntarle a mamá o papá si necesitan ayuda con algo', '🤝'],
  ['gracias', 'Pensar: ¿de qué estoy agradecido hoy?', '💛'],
];
const CASA_PTS = 2.5, CASA_BONO = 10;
function casaHoy() { const k = isoDay(); if (!S.casa || S.casa.day !== k) S.casa = { day: k, done: [], gracias: '' }; return S.casa; }
const CASA_FOTO = { cama: 'Tendí mi cama', luna: 'Revisé el agua y la comida de Luna' }; // estas necesitan foto de evidencia
function casaHTML() {
  const c = casaHoy(), n = c.done.length, all = n === CASA.length;
  c.pend = c.pend || {};
  return `<div class="casa__in">
    <div class="casa__head"><h2 id="casa-title">Puntos por actividades en casa</h2>
      <p>${all ? `¡Completaste todo hoy! Mañana se vuelve a llenar.` : `${CASA_PTS} puntos por cada una y ${CASA_BONO} extra si haces las ${CASA.length}. Hoy llevas ${n} de ${CASA.length}.`}</p></div>
    <ul class="casa__list">${CASA.map(([k, t, e]) => { const ok = c.done.includes(k), pend = c.pend[k]; return `<li class="${ok ? 'ok' : pend ? 'pend' : ''}">
      ${k === 'gracias' && !ok ? `<div class="casa__item"><span class="casa__e">${e}</span><span class="casa__t">${t}</span></div>
        <form class="casa__gr" data-casa-form><input id="casaGr" maxlength="200" placeholder="Hoy estoy agradecido por…" autocomplete="off"><button class="small-btn" type="submit">Listo</button></form>`
      : CASA_FOTO[k] && !ok ? `<label class="casa__item ${pend ? 'is-pend' : ''}"><input type="file" accept="image/*" capture="environment" hidden data-casa-foto="${k}" ${pend ? 'disabled' : ''}>
          <span class="casa__e">${e}</span><span class="casa__t">${t}<small>${pend ? 'Foto enviada. Papá o mamá la van a revisar.' : c.rech?.[k] ? 'No contó. Toma otra foto.' : 'Toma una foto como evidencia'}</small></span>
          <span class="casa__chk">${pend ? '⏳ En revisión' : `📷 Foto · +${CASA_PTS}`}</span></label>`
      : `<button class="casa__item" data-act="casa" data-k="${k}" ${ok ? 'disabled' : ''} aria-pressed="${ok}"><span class="casa__e">${e}</span><span class="casa__t">${t}${k === 'gracias' && ok && c.gracias ? `<small>«${escH(c.gracias)}»</small>` : ''}</span><span class="casa__chk">${ok ? icon('check') : `+${CASA_PTS}`}</span></button>`}</li>`; }).join('')}</ul>
  </div>`;
}
function casaBono() {
  const c = casaHoy();
  if (c.done.length === CASA.length && !c.bono) { c.bono = true; addPoints(CASA_BONO); setTimeout(() => { sfx('fanfare'); confetti(); }, 200); }
}
function casaMark(k, txt) {
  const c = casaHoy(); if (c.done.includes(k) || CASA_FOTO[k]) return;
  c.done.push(k); if (k === 'gracias') c.gracias = txt;
  addPoints(CASA_PTS); sfx('win'); confetti(); casaBono();
  track('casa', { actividad: CASA.find(x => x[0] === k)[1], gracias: k === 'gracias' ? txt : undefined, hechas: c.done.length });
  save(); refreshCounters();
  const box = $('#casa'); if (box) box.innerHTML = casaHTML();
}
async function casaFoto(k, file) {
  const c = casaHoy(); c.pend = c.pend || {};
  try {
    if (!LIVE) throw new Error('local');
    const img = await shrinkImage(file), id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const r = await fetch('/api/fotos', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ foto: { id, clave: 'casa-' + k, titulo: CASA_FOTO[k], dia: c.day, img } }) });
    if (!r.ok) throw new Error('up');
    FOTOS = (await r.json()).fotos || FOTOS;
    c.pend[k] = id; if (c.rech) delete c.rech[k];
    track('foto', { titulo: CASA_FOTO[k] + ' (evidencia en casa)' });
    sfx('win'); save();
  } catch { alert('No se pudo mandar la foto. Revisa el internet e intenta otra vez.'); }
  const box = $('#casa'); if (box) box.innerHTML = casaHTML();
}
function casaRevisadas() {
  // cuando papá o mamá revisan la foto: si la aprobaron, cuenta (los puntos los suma el servidor); si no, puede intentarlo otra vez
  const c = casaHoy(); if (!c.pend) return;
  let cambio = false;
  for (const [k, id] of Object.entries(c.pend)) {
    const f = (FOTOS || []).find(x => x.id === id); if (!f || f.estado === 'pendiente') continue;
    delete c.pend[k]; cambio = true;
    if (f.estado === 'bien') { if (!c.done.includes(k)) c.done.push(k); casaBono(); }
    else (c.rech ||= {})[k] = true;
  }
  if (cambio) { save(); const box = $('#casa'); if (box) box.innerHTML = casaHTML(); syncCloud(false); }
}
/* ---------------- clima de Tijuana (Open-Meteo, sin llave) ---------------- */
const WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=32.5149&longitude=-117.0382&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=America%2FTijuana&forecast_days=7';
const WX_KEY = 'inigo-clima-v1';
function wxInfo(c) {
  if (c === 0) return ['☀️', 'Soleado'];
  if (c <= 2) return ['🌤️', 'Algo nublado'];
  if (c === 3) return ['☁️', 'Nublado'];
  if (c === 45 || c === 48) return ['🌫️', 'Neblina'];
  if (c >= 51 && c <= 57) return ['🌦️', 'Llovizna'];
  if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return ['🌧️', 'Lluvia'];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ['🌨️', 'Nieve'];
  if (c >= 95) return ['⛈️', 'Tormenta'];
  return ['🌤️', 'Variable'];
}
function wxTip(max, min, rain, wind) {
  if (rain >= 60) return 'Lleva paraguas';
  if (rain >= 35) return 'Puede llover';
  if (wind >= 35) return 'Mucho viento';
  if (min <= 8) return 'Ponte chamarra';
  if (max >= 30) return 'Toma mucha agua';
  if (min <= 12) return 'Sudadera en la mañana';
  return 'Buen día para jugar afuera';
}
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
let WX = null;
async function renderWeather() {
  const box = $('#wxdays'); if (!box) return;
  if (!WX) { try { WX = JSON.parse(localStorage.getItem(WX_KEY) || 'null'); } catch { WX = null; } }
  const fresh = WX && Date.now() - WX.at < 30 * 60e3;
  if (WX) paintWeather(WX.data);
  if (fresh) return;
  try {
    let data = null;
    for (const u of (LIVE ? ['/api/clima', WX_URL] : [WX_URL])) { try { const r = await fetch(u, { cache: 'no-store' }); if (r.ok) { data = await r.json(); if (data?.daily) break; } } catch {} }
    if (!data?.daily) throw 0;
    WX = { at: Date.now(), data };
    try { localStorage.setItem(WX_KEY, JSON.stringify(WX)); } catch {}
    paintWeather(data);
  } catch { if (!WX) box.innerHTML = '<p class="wx__off">No pudimos cargar el clima. Revisa el internet y vuelve a intentar.</p>'; }
}
function paintWeather(d) {
  const box = $('#wxdays'), now = $('#wxnow'); if (!box || !d?.daily) return;
  const t = d.daily, today = t.time[0];
  if (now && d.current) { const [e, n] = wxInfo(d.current.weather_code); now.innerHTML = `<span class="wx__big">${e}</span><b>${Math.round(d.current.temperature_2m)}°C</b><span>Ahorita en Tijuana · ${n}</span>`; }
  box.innerHTML = t.time.map((day, i) => {
    const [e, n] = wxInfo(t.weather_code[i]), mx = Math.round(t.temperature_2m_max[i]), mn = Math.round(t.temperature_2m_min[i]);
    const rain = t.precipitation_probability_max?.[i] ?? 0, wind = Math.round(t.wind_speed_10m_max?.[i] ?? 0);
    const dt = new Date(day + 'T12:00:00'), name = day === today ? 'Hoy' : i === 1 ? 'Mañana' : DIAS[dt.getDay()];
    return `<li class="wxday ${i === 0 ? 'on' : ''}"><p class="wxday__d">${name}<small>${dt.getDate()}/${dt.getMonth() + 1}</small></p>
      <span class="wxday__e" role="img" aria-label="${n}">${e}</span><p class="wxday__n">${n}</p>
      <p class="wxday__t"><b>${mx}°</b><span>${mn}°</span></p>
      <p class="wxday__r">💧 ${rain}% · 🌬️ ${wind} km/h</p>
      <p class="wxday__tip">${wxTip(mx, mn, rain, wind)}</p></li>`;
  }).join('');
}
const NCAT = {
  todas: { n: 'Todas', c: 'var(--ink)' }, tijuana: { n: 'Tijuana', c: 'var(--rosa)', i: 'flag' }, ciencia: { n: 'Ciencia', c: 'var(--azul)', i: 'orbit' }, ufos: { n: 'OVNIs', c: 'var(--turquesa)', i: 'ufo' },
  fantasmas: { n: 'Fantasmas', c: '#5a6472', i: 'ghost' }, dinos: { n: 'Dinosaurios y fósiles', c: 'var(--naranja)', i: 'bone' }, clima: { n: 'Clima', c: 'var(--verde)', i: 'storm' },
};
let newsCat = 'todas', NEWS = null;
async function renderNews() {
  const g = $('#ngrid'); if (!g) return;
  if (!NEWS) { try { NEWS = (await (await fetch('noticias.json', { cache: 'no-cache' })).json()).noticias || []; } catch { NEWS = []; } }
  const list = NEWS.filter(n => newsCat === 'todas' || n.cat === newsCat);
  document.querySelectorAll('.nchip').forEach(b => { b.hidden = b.dataset.c !== 'todas' && !NEWS.some(n => n.cat === b.dataset.c); });
  if (!list.length) { g.innerHTML = '<p class="muted">Pronto habrá noticias aquí.</p>'; return; }
  g.innerHTML = list.map((n, i) => { const c = NCAT[n.cat] || NCAT.ciencia; return `<article class="ncard ${i === 0 ? 'big' : ''}" style="--c:${c.c}">
    ${n.img ? `<figure class="ncard__img"><img src="${n.img.src ? escH(n.img.src) : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(n.img.archivo)}?width=${i === 0 ? 1000 : 640}`}" alt="${escH(n.img.alt)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()">
      <span class="ncard__chip">${icon(c.i || 'orbit', 'i')}${escH(c.n)}</span></figure>` : ''}
    <div class="ncard__band"><span>${icon(c.i || 'orbit', 'i')}</span><em>${escH(c.n)}</em></div>
    <div class="ncard__body"><h3>${escH(n.titulo)}</h3><p>${escH(n.texto)}</p>
      <p class="ndato"><b>Dato curioso:</b> ${escH(n.dato)}</p>
      ${n.pregunta ? `<div class="nreto" id="nr-${i}">${nretoHTML(n, i)}</div>` : ''}
      <small>${escH(n.fuente)} · ${escH(n.fecha)}${n.img ? (n.img.src ? `<br>Imagen: ${escH(n.img.autor)}` : `<br>Imagen: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(n.img.archivo)}" target="_blank" rel="noopener">${escH(n.img.autor)}</a>, ${escH(n.img.licencia)}, vía Wikimedia Commons`) : ''}</small></div></article>`; }).join('');
}
/* pregunta y opinión de cada noticia: +10 por contestar bien a la primera (+5 a la segunda) y +10 por opinar */
const newsKey = n => norm(n.titulo).replace(/ /g, '-').slice(0, 60);
const newsList = () => NEWS.filter(n => newsCat === 'todas' || n.cat === newsCat);
function nretoHTML(n, i) {
  S.news = S.news || {};
  const st = S.news[newsKey(n)] || {}, p = n.pregunta;
  if (st.op) return `<p class="nreto__done">${icon('check')} Ya contestaste y diste tu opinión. ¡Gracias!</p>`;
  if (st.q === undefined && !st.open) return `<button class="nreto__go" data-act="nopen" data-i="${i}">${icon('star')} Contesta y gana hasta 20 puntos</button>`;
  if (st.q === undefined) return `<p class="nreto__k">Pregunta</p><p class="nreto__q">${escH(p.q)}</p>
    <div class="nreto__ops">${p.ops.map((o, k) => `<button class="lq__op ${(st.bad || []).includes(k) ? 'wrong' : ''}" data-act="nans" data-i="${i}" data-k="${k}" ${(st.bad || []).includes(k) ? 'disabled' : ''}>${escH(o)}</button>`).join('')}</div>
    ${(st.bad || []).length ? '<p class="nreto__hint">Todavía no. Vuelve a leer la noticia: ahí está la respuesta.</p>' : ''}`;
  return `<p class="nreto__ok">${st.q ? `${icon('check')} ¡Bien! «${escH(p.ops[p.a])}»` : `La respuesta era: <b>${escH(p.ops[p.a])}</b>`}</p>
    <p class="nreto__k">¿Tú qué opinas?</p><p class="nreto__q">${escH(n.opina)}</p>
    <textarea class="nreto__ta" id="nta-${i}" rows="3" placeholder="Escribe al menos 6 palabras. Cuida tus puntos y comas."></textarea>
    <button class="btn" data-act="nop" data-i="${i}">${icon('check')} Mandar mi opinión · +10</button><span class="nreto__hint" id="nh-${i}"></span>`;
}
function newsAct(a, t) {
  const i = +t.dataset.i, n = newsList()[i]; if (!n) return;
  S.news = S.news || {};
  const k = newsKey(n), st = (S.news[k] ||= {});
  if (a === 'nopen') st.open = true;
  else if (a === 'nans') {
    const ok = +t.dataset.k === n.pregunta.a;
    track('respuesta', { tema: 'Noticias', sub: 'Noticias · comprensión', op: n.pregunta.q, dio: n.pregunta.ops[+t.dataset.k], correcta: n.pregunta.ops[n.pregunta.a], ok, intento: (st.bad || []).length + 1 });
    if (ok) { const g = (st.bad || []).length ? 5 : 10; st.q = true; addPoints(g); sfx('win'); confetti(); }
    else { (st.bad ||= []).push(+t.dataset.k); sfx('oops'); if (st.bad.length >= 2) st.q = false; }
  } else if (a === 'nop') {
    const txt = ($('#nta-' + i)?.value || '').trim(), w = txt.split(/\s+/).filter(Boolean).length;
    if (w < 6) { $('#nh-' + i).textContent = ` Llevas ${w} palabras. Escribe al menos 6.`; return; }
    st.op = true; addPoints(10); sfx('win'); confetti();
    track('noticia', { titulo: n.titulo, ok: !!st.q, pregunta: n.opina, opinion: txt.slice(0, 600) });
  }
  save(); refreshCounters();
  const box = $('#nr-' + i); if (box) box.innerHTML = nretoHTML(n, i);
  if (a === 'nans' && st.q !== undefined) setTimeout(() => $('#nta-' + i)?.focus(), 50);
}
function viewHome() {
  show('home');
  setTimeout(calmVideos);
  document.body.classList.remove('win');
  const { ratePts, rateRobux } = S.settings;
  const pct = Math.min(100, S.points / ratePts * 100), left = Math.max(0, ratePts - S.points);
  setTimeout(renderNews);
  setTimeout(renderWeather);
  homeEl.innerHTML = `
  <section class="casa" id="casa" aria-labelledby="casa-title">${casaHTML()}</section>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__in">
      <div>
        <h1 id="hero-title"><span class="ln" data-e style="--d:0">Los retos</span><span class="ln" data-e style="--d:120">de <span class="hl">Iñigo</span></span></h1>
        <p class="hero__lead" data-e style="--d:280">Matemáticas, lectura, escritura e inglés con Luna. Cada reto que resuelves te da puntos y Robux.</p>
        <div class="hero__cta" data-e style="--d:400">
          <button class="btn light" data-act="topics">Elegir un reto ${icon('arrow')}</button>
          <button class="btn line" data-act="start" data-topic="mix">Reto sorpresa</button>
        </div>
        <div class="goalcard" id="goal" data-e style="--d:520">${goalHTML()}</div>
      </div>
      <div class="hero__art" data-e style="--d:150">
        <figure class="frame" style="margin:0"><video class="luna-vid" src="assets/luna/luna-animada.mp4" poster="assets/luna/luna-animada.jpg" autoplay muted loop playsinline preload="auto" aria-label="Luna, la perrita de Iñigo, animada" width="640" height="640"></video><figcaption>Luna</figcaption></figure>
        <p class="bubble pop" style="--d:900">${rachaState().rota ? '¡Te extrañé, Iñigo! Hoy empezamos una racha nueva.' : '¡Hola, Iñigo! ¿Listo para unos retos?'}</p>
        <div class="badge pop" style="--d:1100" aria-hidden="true"><b>+10</b><span>puntos</span></div>
        <div class="hero__avatar pop" style="--d:700"><img src="assets/avatar.webp" alt="El personaje de Roblox de Iñigo" width="312" height="380"></div>
      </div>
    </div>
    <div class="hero__facts" data-e style="--d:640">${examBanner()}${wordsHTML()}</div>
  </section>

  <section class="section paper" id="temas" aria-labelledby="temas-title">
    <div class="section__in">
      <div class="section__head"><h2 id="temas-title">Elige tu reto</h2>
        <p>Cada ronda son 10 hojas. Si aciertas 8 a la primera, subes de nivel en ese tema.</p></div>
      <ul class="tgrid">${Object.entries(TOPICS).filter(([k]) => k !== 'datos' && k !== 'punt').map(([k, t]) => `<li class="${k === 'mix' || k === 'ingles' ? 'wide' : ''}">
        <button class="tcard" style="--c:${t.c}" data-act="start" data-topic="${k}">
          <span class="tcard__face" aria-hidden="true"><span>${FACES[k]}</span></span>
          <span class="tcard__body">
            <span class="tcard__t">${t.name}</span>
            <span class="tcard__go" aria-hidden="true">${icon('arrow')}</span>
            <span class="tcard__s">${t.sub}</span>
            ${k !== 'mix' ? `<span class="tcard__lv">Nivel ${S.levels[k]} de 3 <span class="level">${[1, 2, 3].map(n => `<i class="${n <= S.levels[k] ? 'on' : ''}"></i>`).join('')}</span></span>` : `<span class="tcard__lv">Sumas, tablas, división y problemas mezclados</span>`}
          </span>
        </button></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section paper" id="lee" aria-labelledby="lee-title">
    <div class="section__in">
      <div class="section__head"><h2 id="lee-title">Lee y escribe</h2>
        <p>Escucha las lecturas, contesta las preguntas y practica los puntos, las comas y los acentos.</p></div>
      <ul class="tgrid">
        <li><button class="tcard" style="--c:var(--turquesa)" data-act="lecturas">
          <span class="tcard__face" aria-hidden="true"><span>Había una vez…</span></span>
          <span class="tcard__body"><span class="tcard__t">Lecturas</span><span class="tcard__go" aria-hidden="true">${icon('arrow')}</span>
            <span class="tcard__s">${LEE.lecturas.length} cuentos con audio y preguntas</span>
            <span class="tcard__lv">${Object.keys(S.lect || {}).length} de ${LEE.lecturas.length} leídas</span></span></button></li>
        <li><button class="tcard" style="--c:#c2362b" data-act="start" data-topic="punt">
          <span class="tcard__face" aria-hidden="true"><span>¿Qué? Sí, ¡ya!</span></span>
          <span class="tcard__body"><span class="tcard__t">Puntuación</span><span class="tcard__go" aria-hidden="true">${icon('arrow')}</span>
            <span class="tcard__s">Acentos, puntos, comas y signos</span>
            <span class="tcard__lv">Nivel ${S.levels.punt} de 3 <span class="level">${[1, 2, 3].map(n => `<i class="${n <= S.levels.punt ? 'on' : ''}"></i>`).join('')}</span></span></span></button></li>
        <li><button class="tcard" style="--c:var(--naranja)" data-act="cuaderno">
          <span class="tcard__face" aria-hidden="true"><span>✏️ + 📷</span></span>
          <span class="tcard__body"><span class="tcard__t">Mi cuaderno</span><span class="tcard__go" aria-hidden="true">${icon('arrow')}</span>
            <span class="tcard__s">Corrige el texto a mano y manda la foto</span>
            <span class="tcard__lv">30 puntos por hoja aprobada</span></span></button></li>
        <li><button class="tcard" style="--c:var(--azul)" data-act="guia">
          <span class="tcard__face" aria-hidden="true"><span>.  ,  ´</span></span>
          <span class="tcard__body"><span class="tcard__t">Aprende</span><span class="tcard__go" aria-hidden="true">${icon('arrow')}</span>
            <span class="tcard__s">Cómo se usan el punto, la coma y el acento</span>
            <span class="tcard__lv">Con ejemplos y trucos</span></span></button></li>
      </ul>
    </div>
  </section>

  <section class="wx" id="clima" aria-labelledby="wx-title">
    <div class="section__in">
      <div class="wx__top">
        <figure class="wx__photo"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/TJ_aerial.jpg?width=900" alt="Tijuana vista desde un avión, con el mar al fondo" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('noimg')"></figure>
        <div class="wx__head"><h2 id="wx-title">El clima en Tijuana esta semana</h2>
          <p class="wx__now" id="wxnow"></p>
          <p class="wx__lead">Revisa cómo va a estar cada día y qué te conviene llevar a la escuela.</p></div>
      </div>
      <ol class="wxdays" id="wxdays"><li class="wx__off">Cargando el pronóstico…</li></ol>
      <p class="wx__credit">Pronóstico: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0) · Foto: <a href="https://commons.wikimedia.org/wiki/File:TJ_aerial.jpg" target="_blank" rel="noopener">Jason Pratt</a>, CC BY 2.0, vía Wikimedia Commons</p>
    </div>
  </section>

  <section class="news" id="noticias" aria-labelledby="news-title">
    <div class="section__in">
      <div class="section__head"><h2 id="news-title">Noticias curiosas</h2>
        <p>Lo más interesante de ciencia, OVNIs, fantasmas, dinosaurios y clima, explicado para ti.</p></div>
      <div class="ncats" role="group" aria-label="Elegir tema de noticias">${Object.entries(NCAT).map(([k, c]) => `<button class="nchip ${k === newsCat ? 'on' : ''}" data-act="ncat" data-c="${k}" style="--c:${c.c}" aria-pressed="${k === newsCat}">${c.n}</button>`).join('')}</div>
      <div class="ngrid" id="ngrid"><p class="muted">Cargando noticias…</p></div>
    </div>
  </section>
  <section class="section paper datos-sec" id="datos" aria-labelledby="datos-title">
    <div class="section__in">
      <div class="section__head"><h2 id="datos-title">Preguntas sobre ti</h2>
        <p>Si algún día te pierdes, saber dónde vives y cómo se llaman tus papás te ayuda a regresar a casa. ¿Te lo sabes de memoria?</p></div>
      <ul class="tgrid"><li class="wide">
        <button class="tcard" style="--c:var(--rosa)" data-act="start" data-topic="datos" ${misDatos().length ? '' : 'disabled'}>
          <span class="tcard__face" aria-hidden="true"><span>¿Dónde vives?</span></span>
          <span class="tcard__body">
            <span class="tcard__t">Mis datos</span>
            <span class="tcard__go" aria-hidden="true">${icon('arrow')}</span>
            <span class="tcard__s">${misDatos().length ? `${misDatos().length} preguntas · escribe la respuesta con el teclado` : 'Papá o mamá tienen que llenar tus datos en la Zona de papás'}</span>
            <span class="tcard__lv">Hasta 10 puntos por cada respuesta</span>
          </span>
        </button></li></ul>
    </div>
  </section>
  <footer class="foot"><div class="foot__in"><span>El progreso de Iñigo se guarda en este dispositivo.</span>
    <button class="small-btn" data-act="parent">${icon('lock')} Zona de papás</button></div></footer>`;
}

function progressDots() {
  return `<div class="progress" aria-label="Hoja ${R.i + 1} de ${R.total}">${Array.from({ length: R.total }, (_, i) => `<i class="${R.results[i] || (i === R.i ? 'now' : '')}"></i>`).join('')}</div>`;
}
// En columna: una casilla por número. La resaltada es donde cae el siguiente; se puede tocar cualquiera.
function cellsValue() {
  const c = R.cells, first = c.findIndex(x => x !== '');
  return first < 0 ? '' : c.slice(first).map(x => x || '0').join('');
}
function cellsHTML() {
  const n = R.cells.length;
  return `<span class="cells" id="ans" role="group" aria-label="Tu respuesta, una casilla por número">${R.cells.map((d, i) => `<button type="button" class="cell ${i === R.cur && !R.locked ? 'on' : ''}" data-act="cell" data-i="${i}" aria-label="${['unidades', 'decenas', 'centenas', 'millares'][n - 1 - i] || 'casilla'}${d ? ': ' + d : ''}"><span>${d || '&nbsp;'}</span></button>`).join('')}</span>`;
}
function clearInput() { R.input = ''; if (R.cells) { R.cells = R.cells.map(() => ''); R.cur = R.cells.length - 1; } refreshAnswer(); }
function answerCell(cls = '') {
  const v = R.input;
  return `<span class="answer ${cls} ${v ? '' : 'empty'} ${R.locked ? '' : 'caret'}" id="ans" aria-live="polite">${v || '0'}</span>`;
}
function problemHTML() {
  const p = R.p;
  if (p.layout === 'column') {
    const w = Math.max(R.cells.length, String(p.a).length, String(p.b).length + 1);
    return `<p class="ask">En columna: empieza por la derecha. Puedes tocar la casilla donde quieras escribir.</p>
      <div class="column" role="math" aria-label="${p.a} ${p.op === '+' ? 'más' : 'menos'} ${p.b}">
        <div class="row">${String(p.a).padStart(w, ' ').replace(/ /g, '&nbsp;')}</div>
        <div class="row"><span class="op">${p.op}</span>${p.b}</div>
        <div class="rule"></div>
        <div class="row">${cellsHTML()}</div></div>`;
  }
  if (p.layout === 'inline') return `<p class="ask">¿Cuánto es?</p><div class="expr" role="math"><span>${p.a}</span><span class="op">${p.op}</span><span>${p.b}</span><span class="op">=</span>${answerCell()}</div>`;
  if (p.layout === 'story') return `<p class="story">${p.story}</p><div class="expr" style="font-size:clamp(48px,6vw,80px)">${/\$/.test(p.story) ? '<span class="op">$</span>' : ''}${answerCell()}</div>`;
  if (p.layout === 'text') return `<p class="ask">${p.label || ''}</p><p class="story">${escH(p.ask)}</p>
    <form class="txtans" id="txtForm" autocomplete="off"><input id="txt" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="Tu respuesta" placeholder="Escribe aquí">
    <button class="btn" type="submit">${icon('check')} Comprobar</button></form>`;
  if (p.sub) return `<p class="ask">${p.label || 'Inglés'}</p><p class="story">${p.ask}</p>${p.figure}`;
  return `<p class="ask">${p.ask}</p>${p.figure}`;
}
function viewPlay() {
  show('play');
  const p = R.p;
  const choice = p.layout === 'figure', text = p.layout === 'text';
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button><span class="grow"></span>${progressDots()}</div>
    <div class="board ${text ? 'one' : ''}">
      <div class="problem" id="problem">${problemHTML()}<div class="stamp" id="stamp"></div><p class="feedback" id="fb" aria-live="assertive"></p></div>
      ${text ? '' : choice
        ? `<div class="choices ${p.long ? 'long' : ''}" role="group" aria-label="Opciones">${p.choices.map((c, i) => `<button class="choice" data-act="choose" data-v="${escH(c)}" aria-keyshortcuts="${i + 1}">${escH(c)}</button>`).join('')}</div>`
        : `<div class="pad" role="group" aria-label="Teclado de números">${[7, 8, 9, 4, 5, 6, 1, 2, 3].map(n => `<button class="key" data-act="key" data-k="${n}">${n}</button>`).join('')}
            <button class="key del" data-act="key" data-k="del" aria-label="Borrar">${icon('del')}</button><button class="key" data-act="key" data-k="0">0</button>
            <button class="key" data-act="key" data-k="clr" aria-label="Borrar todo" style="font-size:20px;font-family:var(--font-ui)">C</button>
            <button class="key go" data-act="check" id="go" disabled>${icon('check')} Comprobar</button></div>`}
    </div></div>`;
  if (text) {
    const f = $('#txtForm'), inp = $('#txt');
    f.addEventListener('submit', e => { e.preventDefault(); if (inp.value.trim() && !R.locked) check(inp.value); });
    setTimeout(() => inp.focus(), 50);
  }
  if (p.autoplay) setTimeout(() => speakEn(p.speak), 700);
  if (R.i === 0 && R.attempts === 0 && R.topic === 'datos') setNote('Si algún día te pierdes, estos datos te ayudan a regresar a casa.', '¿Te lo sabes?');
  else if (R.i === 0 && R.attempts === 0) setNote('Lee el reto con calma. Si te equivocas, aquí te escribo cómo pensarlo.', '¡A concentrarse!');
  else setNote('');
}
function refreshAnswer() {
  const a = $('#ans'); if (!a) return;
  if (R.cells) {
    R.input = cellsValue(); a.outerHTML = cellsHTML();
    const go = $('#go'); if (go) go.disabled = !R.input || R.locked;
    return;
  }
  a.textContent = R.input || '0';
  a.classList.toggle('empty', !R.input);
  const go = $('#go'); if (go) go.disabled = !R.input || R.locked;
}

/* ---------------- answering ---------------- */
const ENCOURAGE = ['¡Casi!', 'Respira, tú puedes.', 'Los errores también enseñan.', 'Luna cree en ti.', '¡Vas muy bien, sigue!'];
const PRAISE = ['¡Excelente!', '¡Bien pensado!', '¡Eso, Iñigo!', '¡Crack!', '¡Lo lograste!', '¡Perfecto!'];
function check(value) {
  if (R.locked) return;
  const p = R.p;
  const priv = !!p.priv;
  const ok = p.layout === 'text' ? p.accepts.includes(norm(value)) : p.layout === 'figure' ? String(value) === String(p.answer) : Number(value) === Number(p.answer);
  // los datos personales no salen del dispositivo: al panel solo va la pregunta y si acertó
  track('respuesta', { examen: R.exam || undefined, hoja: R.i + 1, tema: TOPICS[p.topic].name, op: opText(p), sub: p.sub, dio: priv ? undefined : String(value), correcta: priv ? undefined : String(p.answer), ok, intento: R.attempts + 1 });
  if (R.exam) {
    R.locked = true;
    R.log.push({ topic: p.topic, skill: skillOf(p), ok, q: opText(p), dio: String(value), correcta: String(p.answer), priv });
    R.results[R.i] = 'done';
    if (ok) addPoints(5);
    sfx('tap');
    $('#fb').textContent = 'Respuesta guardada.';
    setTimeout(advance, 700);
    return;
  }
  if (ok) return correct();
  R.attempts++;
  const prob = $('#problem'); prob.classList.remove('shake'); void prob.offsetWidth; prob.classList.add('shake');
  avatar.classList.remove('wave'); void avatar.offsetWidth; avatar.classList.add('wave');
  sfx('oops');
  if (R.attempts < 3) {
    $('#fb').innerHTML = (R.attempts === 1 ? 'Todavía no. Lee la pista y vuelve a intentarlo.' : 'Ya casi. Mira la otra pista.') + `<span class="hint-m">${p.hints[R.attempts - 1]}</span>`;
    setNote(p.hints[R.attempts - 1], pick(ENCOURAGE));
    say('intenta');
    clearInput();
    if (p.layout === 'text') { $('#txt').value = ''; $('#txt').focus(); }
  } else {
    R.locked = true;
    track('solucion', { hoja: R.i + 1, tema: TOPICS[p.topic].name, op: opText(p), sub: p.sub, correcta: priv ? undefined : String(p.answer) });
    $('#fb').textContent = '';
    setNote(`${p.solution}<br><br>La próxima te sale. ¡Sigue!`, p.layout === 'text' || p.speak ? 'La respuesta es:' : 'Mira cómo se resuelve:');
    if (p.speak) setTimeout(() => speakEn(p.speak), 300); else say('solucion');
    R.results[R.i] = 'miss'; R.streak = 0;
    if (p.layout === 'figure') document.querySelectorAll('.choice').forEach(b => { b.disabled = true; if (b.dataset.v === p.answer) b.classList.add('picked'); });
    else if (p.layout === 'text') { $('#txt').value = p.answer; $('#txt').disabled = true; $('#txtForm button').disabled = true; }
    else if (R.cells) { const v = String(p.answer).padStart(R.cells.length, ' '); R.cells = [...v].map(x => x.trim()); R.cur = -1; refreshAnswer(); $('#go').disabled = true; }
    else { R.input = String(p.answer); refreshAnswer(); $('#go').disabled = true; }
    $('#fb').innerHTML = `<button class="btn" data-act="next" style="margin-top:8px">Siguiente hoja</button>`;
    $('#fb [data-act=next]').focus();
  }
}
function correct() {
  R.locked = true;
  const gained = [10, 6, 3][R.attempts];
  R.streak++; R.results[R.i] = R.attempts === 0 ? 'ok' : 'meh';
  if (R.attempts === 0) R.firstTry++;
  let bonus = 0;
  if (R.streak > 0 && R.streak % 3 === 0) bonus = 5;
  addPoints(gained + bonus);
  R.earned += gained + bonus;

  S.markerIdx++; setMarker(); save();
  document.body.classList.add('win');
  luna.classList.remove('jump'); void luna.offsetWidth; luna.classList.add('jump');
  avatar.classList.remove('spin'); void avatar.offsetWidth; avatar.classList.add('spin');
  const st = $('#stamp'); st.textContent = pick(PRAISE); st.classList.add('go');
  $('#fb').textContent = `+${gained} puntos${bonus ? ` y +${bonus} por racha` : ''}`;
  setNote(bonus ? `¡${R.streak} seguidas! Te ganaste <b>+${bonus}</b> extra.` : R.attempts ? 'Pensaste con la pista y lo resolviste. ¡Así se aprende!' : '');
  sfx('stamp'); setTimeout(() => sfx('win'), 140);
  say(bonus ? 'racha' : 'correcto');
  confetti();
  setTimeout(advance, reduced ? 900 : 1500);
}
function today() { const d = new Date(); const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; if (!S.day || S.day.date !== k) S.day = { date: k, pts: 0, rounds: 0 }; return S.day; }
function addPoints(n) { today().pts += n; S.points += n; S.earned += n; S.robux = (S.robux || 0) + n * S.settings.rateRobux / S.settings.ratePts; save(); const el = $('#pts'); if (el) el.textContent = fmt(S.points); }

function advance() {
  document.body.classList.remove('win');
  R.i++;
  const done = R.i >= R.total;
  turnPage(() => { if (done) finishRound(); else { nextProblem(); viewPlay(); } });
}
function turnPage(render) {
  const sheet = $('#sheet');
  if (reduced) { render(); return; }
  const leaf = sheet.cloneNode(true);
  leaf.removeAttribute('id'); leaf.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
  leaf.classList.add('leaf'); leaf.setAttribute('aria-hidden', 'true'); leaf.insertAdjacentHTML('beforeend', '<div class="shade"></div>');
  $('#notebook').appendChild(leaf);
  render();
  sfx('flip');
  requestAnimationFrame(() => leaf.classList.add('turn'));
  leaf.addEventListener('animationend', e => { if (e.target === leaf) leaf.remove(); });
  setTimeout(() => leaf.remove(), 1400);
}
function confetti() {
  if (reduced) return;
  const b = $('#burst'), cols = ['var(--azul)', 'var(--verde)', 'var(--naranja)', 'var(--rosa)', 'var(--amarillo)'];
  const r = ($('#problem') || $('#main') || document.body).getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let h = '';
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * Math.PI * 2, d = 140 + Math.random() * 320;
    h += `<i style="left:${cx}px;top:${cy}px;background:${pick(cols)};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 220}px;--rot:${rnd(-540, 540)}deg;--t:${rnd(800, 1400)}ms;border-radius:${Math.random() < .5 ? '50%' : '3px'}"></i>`;
  }
  b.innerHTML = h; setTimeout(() => { b.innerHTML = ''; }, 1500);
}

function finishRound() {
  if (R.exam) return finishExam();
  const ok = R.results.filter(x => x === 'ok' || x === 'meh').length;
  let bonus = 10; if (R.firstTry === R.total) bonus += 20;
  addPoints(bonus); R.earned += bonus;
  S.rounds++; today().rounds++;
  const bonoRacha = bumpRacha(); R.earned += bonoRacha;
  track('fin', { tema: TOPICS[R.topic].name, aciertos: ok, primera: R.firstTry, ganados: R.earned + 0 });
  let levelMsg = '';
  const lv = t => {
    if (R.firstTry >= 8 && S.levels[t] < 3) { S.levels[t]++; levelMsg = `¡Subiste al nivel ${S.levels[t]} de ${TOPICS[t].name}!`; }
    else if (ok <= 4 && S.levels[t] > 1) { S.levels[t]--; }
  };
  if (R.topic !== 'mix' && R.topic !== 'datos') lv(R.topic);
  save();
  sfx('fanfare');
  say(R.firstTry === R.total ? 'perfecta' : levelMsg ? 'nivel' : 'ronda');
  setNote(levelMsg || (ok >= 7 ? '¡Qué buena ronda! Luna está orgullosa de ti.' : 'Cada ronda te hace más fuerte. ¿Otra?'), '¡Terminaste!');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2>¡Ronda terminada, Iñigo!</h2>
    <div class="stats">
      <div class="stat"><b>${ok}/${R.total}</b><span>retos resueltos</span></div>
      <div class="stat"><b>${R.firstTry}</b><span>a la primera</span></div>
      <div class="stat"><b>+${R.earned}</b><span>puntos ganados</span></div>
    </div>
    <p class="muted" style="margin-bottom:12px">Incluye ${bonus} puntos por terminar la ronda${R.firstTry === R.total ? ', con premio de ronda perfecta' : ''}.</p>
    ${rachaMsg(bonoRacha)}<div style="height:12px"></div>
    <div class="row-actions"><button class="btn" data-act="start" data-topic="${R.topic}">${icon('again')} Otra ronda</button>
      <button class="btn ghost" data-act="robux">${icon('gift')} Ver mis Robux</button></div></div>`;
  R = null;
}

/* ---------------- Robux ---------------- */
function viewRobux() {
  show('robux');
  const { ratePts, rateRobux } = S.settings;
  const total = Math.floor(S.robux || 0), paid = Math.min(total, S.robuxPaid || 0), owe = total - paid;
  setNote(`Cada <b>${fmt(ratePts)} puntos</b> son <b>${rateRobux} Robux</b>. Tus papás ven tu total y te los compran.`, 'Así funciona');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2>Mis Robux</h2>
    <div class="recibe">
      <p class="recibe__k">${isFriday() ? 'Hoy en la tarde o noche te llegan' : 'Este viernes te llegan'}</p>
      <p class="recibe__n"><b>${fmt(owe)}</b> Robux</p>
      <p class="recibe__s">Son los que has ganado desde la última vez que te compraron. Los que ya te compraron no se vuelven a contar.</p>
    </div>
    <div class="stats">
      <div class="stat"><b>${fmt(total)}</b><span>Robux ganados desde que empezaste</span></div>
      <div class="stat"><b>${fmt(paid)}</b><span>ya te compraron</span></div>
      <div class="stat"><b>${fmt(S.points)}</b><span>puntos</span></div>
    </div>
    <p class="muted">¡Mira todo lo que has avanzado! Ganaste ${fmt(total)} Robux en total: ${fmt(paid)} ya los tienes y ${fmt(owe)} te llegan ${isFriday() ? 'hoy' : 'este viernes'}.</p>
    <h3 class="examh">¿Qué tan lejos has llegado?</h3>
    ${avanceHTML(true)}
    ${fridayNote()}
    ${isFriday() ? examBanner() : ''}
  </div>`;
}


/* ---------------- examen de los viernes ---------------- */
// No decide si cobra: solo le dice qué repasar.
const EXAM_N = 15;
const examKey = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const examDoneToday = () => S.exam && S.exam.date === examKey();
function examBanner() {
  if (!isFriday()) return `<p class="exam-note">${icon('flag')}<span>Los viernes hay <b>examen</b> antes de cobrar tus Robux.</span></p>`;
  if (examDoneToday()) return `<div class="exam-cta done"><span><b>Examen del viernes: ${S.exam.score} de ${S.exam.total}</b>Ya lo hiciste. Mira qué te toca repasar.</span><button class="btn light" data-act="examres">Ver resultados</button></div>`;
  return `<div class="exam-cta"><span><b>Hoy es viernes: examen</b>Antes de cobrar tus Robux haz tu examen: ${EXAM_N} preguntas, sin pistas.</span><button class="btn light" data-act="exam">Empezar examen</button></div>`;
}
function skillOf(p) {
  if (p.sub) return p.sub;
  if (p.layout === 'column') return p.op === '+' ? ((p.a % 10) + (p.b % 10) >= 10 ? 'Sumas llevando' : 'Sumas sin llevar') : ((p.a % 10) < (p.b % 10) ? 'Restas pidiendo prestado' : 'Restas sin pedir prestado');
  if (p.op === '×') { if (p.a > 10 || p.b > 10) return 'Multiplicar números de 2 cifras'; const t = Math.max(p.a, p.b) === 10 ? Math.min(p.a, p.b) : Math.max(p.a, p.b); return `Tabla del ${t}`; }
  if (p.op === '÷') return p.answer > 10 ? 'Divisiones con resultado de 2 cifras' : `Dividir entre ${p.b}`;
  const q = opText(p);
  return /\$/.test(q) ? 'Problemas de dinero' : /hora|reloj/i.test(q) ? 'Leer el reloj' : /fracci/i.test(q) ? 'Fracciones' : 'Problemas razonados';
}
function startExam() {
  track('ronda', { tema: 'Examen del viernes' });
  const plan = shuffle(['suma', 'mult', 'div', 'prob', 'ingles'].flatMap(t => [t, t, t]));
  R = { topic: 'examen', exam: true, plan, log: [], i: 0, results: [], earned: 0, streak: 0, firstTry: 0, p: null, input: '', attempts: 0, locked: false, total: EXAM_N };
  nextProblem();
  viewPlay();
  setNote('Una sola oportunidad por pregunta y sin pistas. Lee con calma. ¡Tú puedes!', 'Examen del viernes');
  const sh = $('#sheet'); sh.classList.remove('enter'); void sh.offsetWidth; sh.classList.add('enter');
}
function finishExam() {
  const log = R.log, score = log.filter(x => x.ok).length;
  const topics = {};
  for (const x of log) { const t = (topics[x.topic] ||= { n: 0, ok: 0 }); t.n++; if (x.ok) t.ok++; }
  const miss = {};
  for (const x of log) if (!x.ok) { const m = (miss[x.skill] ||= { n: 0, topic: x.topic }); m.n++; }
  const study = Object.entries(miss).sort((a, b) => b[1].n - a[1].n).map(([k, v]) => [k, v.topic]);
  S.exam = { date: examKey(), at: Date.now(), score, total: log.length,
    topics: Object.entries(topics).map(([k, v]) => [k, v.ok, v.n]), study,
    missed: log.filter(x => !x.ok).map(x => ({ q: x.q, dio: x.priv ? '' : x.dio, correcta: x.correcta })) };
  save();
  track('examen', { puntaje: score, total: log.length, estudiar: study.map(s => s[0]).join('; ') || 'Nada: todo bien',
    temas: S.exam.topics.map(([k, ok, n]) => `${TOPICS[k].name} ${ok}/${n}`).join('; ') });
  clearTimeout(window.__pushT); syncCloud(true);
  R = null;
  sfx('fanfare');
  viewExamResults();
}
function viewExamResults() {
  show('examen');
  const e = S.exam; if (!e) return viewHome();
  setNote('El examen no cambia tus Robux: sirve para saber qué repasar esta semana.', '¡Terminaste el examen!');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2>Resultados del examen</h2>
    <div class="big-robux"><b style="color:var(--marker)">${e.score}/${e.total}</b><span class="hand" style="font-size:26px;font-weight:700">respuestas correctas</span></div>
    <div class="examtopics">${e.topics.map(([k, ok, n]) => `<div class="barrow"><span>${TOPICS[k].name}</span><span class="t"><span style="width:${Math.round(ok / n * 100)}%;background:${TOPICS[k].c}"></span></span><em>${ok}/${n}</em></div>`).join('')}</div>
    <h3 class="examh">${e.study.length ? 'Esta semana repasa' : '¡Todo te salió bien!'}</h3>
    ${e.study.length ? `<ul class="study">${e.study.map(([sk, tp]) => `<li><span>${escH(sk)}</span><button class="small-btn" data-act="start" data-topic="${tp}">Practicar</button></li>`).join('')}</ul>` : '<p class="muted">No hay nada pendiente. Sigue practicando lo que más te guste.</p>'}
    ${e.missed.length ? `<h3 class="examh">Las que fallaste</h3><ul class="missed">${e.missed.map(m => `<li>${escH(m.q)} <span>Pusiste ${escH(m.dio || '—')} · era <b>${escH(m.correcta)}</b></span></li>`).join('')}</ul>` : ''}
    <div class="row-actions" style="margin-top:24px"><button class="btn" data-act="robux">${icon('gift')} Ver mis Robux</button></div>
  </div>`;
}

/* ---------------- terminar jornada ---------------- */
function viewJornada(done) {
  show('jornada'); R = null;
  const d = today();
  if (done) {
    setNote('¡Hasta la próxima! Descansa, te lo ganaste.', 'Jornada guardada');
    main.innerHTML = `<div class="view"><div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
      <h2>¡Jornada guardada, Iñigo!</h2>
      <div class="stats"><div class="stat"><b>${fmt(d.pts)}</b><span>puntos hoy</span></div><div class="stat"><b>${d.rounds}</b><span>rondas hoy</span></div><div class="stat"><b>${fmt(Math.floor(S.robux || 0))}</b><span>Robux ganados</span></div></div>
      <p class="muted" style="margin-bottom:22px">Tu progreso quedó guardado. Gracias por escribir: te ganaste 15 puntos extra.</p>
      ${fridayNote()}
      <div class="row-actions" style="margin-top:22px"><button class="btn" data-act="home">${icon('back')} Volver al inicio</button></div></div>`;
    return;
  }
  setNote('Escribe con tus palabras. No hay respuestas buenas o malas.', 'Antes de irte');
  main.innerHTML = `<div class="view"><div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2>Terminar jornada</h2>
    <p class="muted" style="margin:10px 0 22px">Hoy llevas <b>${fmt(d.pts)} puntos</b> en <b>${d.rounds} ${d.rounds === 1 ? 'ronda' : 'rondas'}</b>. Escribe una oración en cada pregunta y guardamos tu progreso.</p>
    <form id="jForm" class="jform" autocomplete="off">
      <label for="j1">¿Cuál fue el reto más difícil esta vez?</label>
      <textarea id="j1" maxlength="200" rows="2" placeholder="El más difícil fue…"></textarea>
      <label for="j2">¿Cuál reto se te hizo más sencillo?</label>
      <textarea id="j2" maxlength="200" rows="2" placeholder="El más fácil fue…"></textarea>
      <label for="j3">¿De qué estás agradecido hoy?</label>
      <textarea id="j3" maxlength="200" rows="2" placeholder="Hoy estoy agradecido por…"></textarea>
      <p class="err" id="jerr"></p>
      <button class="btn" type="submit">${icon('flag')} Guardar y terminar</button>
    </form></div>`;
  $('#j1').focus();
  $('#jForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = ['#j1', '#j2', '#j3'].map(id => $(id).value.trim());
    const bad = v.findIndex(x => x.split(/\s+/).filter(Boolean).length < 3);
    if (bad >= 0) { $('#jerr').textContent = 'Escribe una oración completa, de por lo menos tres palabras, en cada pregunta.'; $(['#j1', '#j2', '#j3'][bad]).focus(); return; }
    track('jornada', { dificil: v[0], facil: v[1], gracias: v[2], ptsHoy: d.pts, rondasHoy: d.rounds });
    addPoints(15);
    clearTimeout(window.__pushT); syncCloud(true);
    sfx('fanfare'); confetti();
    viewJornada(true);
  });
}

/* ---------------- zona de papás ---------------- */
let unlocked = false;
function viewParent(msg = '') {
  show('parent');
  setNote('Esta parte es solo para papá y mamá.', 'Zona de papás');
  const bar = `<div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>`;
  if (!S.settings.pin || !unlocked) {
    const creating = !S.settings.pin;
    main.innerHTML = `<div class="view">${bar}<h2>${creating ? 'Crea el PIN de papás' : 'Escribe el PIN de papás'}</h2>
      <p class="muted" style="margin:10px 0 22px">${creating ? 'Con este PIN se marcan los vales como pagados y se cambia cuántos Robux vale cada punto.' : 'Para entrar a la configuración.'}</p>
      <form id="pinForm" autocomplete="off">
        <div class="field"><label for="pin1">PIN de 4 números</label><input id="pin1" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" type="password" required></div>
        ${creating ? '<div class="field"><label for="pin2">Repite el PIN</label><input id="pin2" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" type="password" required></div>' : ''}
        <p class="err" id="err">${msg}</p>
        <button class="btn" type="submit">${creating ? 'Guardar PIN' : 'Entrar'}</button></form></div>`;
    $('#pin1').focus();
    $('#pinForm').addEventListener('submit', e => {
      e.preventDefault();
      const p1 = $('#pin1').value;
      if (!/^\d{4}$/.test(p1)) return ($('#err').textContent = 'El PIN debe tener 4 números.');
      if (creating) {
        if (p1 !== $('#pin2').value) return ($('#err').textContent = 'Los dos PIN no coinciden. Escríbelos otra vez.');
        S.settings.pin = p1; save(); unlocked = true; viewParent();
      } else if (p1 === S.settings.pin) { unlocked = true; viewParent(); }
      else { $('#err').textContent = 'Ese PIN no es. Intenta de nuevo.'; $('#pin1').value = ''; }
    });
    return;
  }
  const st = S.settings;
  main.innerHTML = `<div class="view">${bar}<h2>Configuración</h2>
    <div class="card" style="margin:20px 0 8px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
      <p style="margin:0"><b>Panel en vivo:</b> ve desde tu celular qué está haciendo Iñigo, reto por reto.</p>
      <a class="btn" href="/papa" target="_blank" rel="noopener" style="text-decoration:none">Abrir panel en vivo ${icon('arrow')}</a></div>
    <form id="cfg" style="margin-top:22px">
      <p style="margin-bottom:14px"><b>Robux:</b> cada ${fmt(st.ratePts)} puntos son ${st.rateRobux} Robux. Lleva <b>${fmt(Math.floor(S.robux || 0))} Robux</b> ganados (${fmt(Math.floor(S.robux || 0) - Math.min(Math.floor(S.robux || 0), S.robuxPaid || 0))} por comprarle). La tasa y los pagos se manejan en el panel en vivo.</p>
      <label class="toggle"><input type="checkbox" id="sv" ${st.voice ? 'checked' : ''}> Voz de Luna y grabaciones</label>
      <label class="toggle"><input type="checkbox" id="st" ${st.tts ? 'checked' : ''}> Si falta una grabación, que hable la voz del navegador</label>
      <p class="err" id="err">${msg}</p>
      <div class="row-actions"><button class="btn" type="submit">${icon('check')} Guardar</button>
        <button class="btn ghost" type="button" data-act="addpts">+100 puntos de regalo</button></div>
    </form>
    <h2 style="font-size:30px;margin-top:36px">Datos de Iñigo</h2>
    <p class="muted" style="margin:10px 0 16px">Las preguntas de "Mis datos". Solo se guardan en este dispositivo, no en internet ni en el panel. Si una respuesta se puede decir de varias formas, sepáralas con <b>/</b>. Las preguntas sin respuesta no se hacen.</p>
    <form id="datosForm" autocomplete="off"><div class="datos-ed">${(st.datos || []).map((d, i) => `<div class="datos-row">
      <input aria-label="Pregunta ${i + 1}" data-dq="${i}" value="${escH(d.q)}" placeholder="Pregunta">
      <input aria-label="Respuesta ${i + 1}" data-da="${i}" value="${escH(d.a)}" placeholder="Respuesta">
      <button type="button" class="small-btn" data-act="deldato" data-i="${i}" aria-label="Quitar pregunta ${i + 1}">Quitar</button></div>`).join('')}</div>
      <div class="row-actions" style="margin-top:14px"><button class="btn" type="submit">${icon('check')} Guardar datos</button>
        <button class="btn ghost" type="button" data-act="adddato">Agregar pregunta</button></div></form>
    <h2 style="font-size:30px;margin-top:36px">Progreso</h2>
    <p class="muted" style="margin:10px 0 16px">${S.rounds} rondas jugadas · ${fmt(S.earned)} puntos ganados en total · niveles: ${Object.entries(S.levels).map(([k, v]) => `${TOPICS[k].name} ${v}`).join(', ')}.</p>
    <div class="row-actions"><button class="btn ghost" type="button" data-act="lock">${icon('lock')} Cerrar zona de papás</button></div></div>`;
  $('#datosForm').addEventListener('submit', e => { e.preventDefault(); readDatos(); save(); viewParent('Datos guardados.'); });
  $('#cfg').addEventListener('submit', e => {
    e.preventDefault();
    Object.assign(st, { voice: $('#sv').checked, tts: $('#st').checked }); saveLocal();
    viewParent('Guardado.');
  });
}

function readDatos() {
  const rows = [...document.querySelectorAll('.datos-row')];
  if (!rows.length) return;
  S.settings.datos = rows.map(r => ({ q: r.querySelector('[data-dq]').value.trim(), a: r.querySelector('[data-da]').value.trim() })).filter(d => d.q);
}

/* ---------------- racha diaria ---------------- */
// Cada día seguido que termina una ronda o una lectura gana un bono que crece (+5, +10, +15… hasta +30).
// Si se salta un día, la racha empieza de nuevo, pero nunca pierde lo que ya ganó.
const isoDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const yesterdayIso = () => { const d = new Date(); d.setDate(d.getDate() - 1); return isoDay(d); };
function rachaState() {
  const r = S.racha || { n: 0, day: '' };
  if (r.day === isoDay()) return { n: r.n, hoy: true };
  if (r.day === yesterdayIso()) return { n: r.n, hoy: false };
  return { n: 0, hoy: false, rota: r.n > 0 };
}
function bumpRacha() {
  const k = isoDay(), r = S.racha || { n: 0, day: '' };
  if (r.day === k) return 0;
  const n = r.day === yesterdayIso() ? r.n + 1 : 1;
  S.racha = { n, day: k };
  const bono = Math.min(5 * n, 30);
  addPoints(bono);
  track('racha', { dias: n, bono });
  return bono;
}
const rachaMsg = b => b ? `<p class="racha-won">🔥 <b>Racha de ${S.racha.n} ${S.racha.n === 1 ? 'día' : 'días'}</b>: +${b} puntos extra por practicar hoy.</p>` : '';
function rachaHTML() {
  const r = rachaState();
  if (r.n === 0) return `<div class="racha off">🔥<span><b>Racha: 0 días</b>${r.rota ? '¡Te extrañé! Hoy empiezas una racha nueva.' : 'Termina una ronda o una lectura hoy para empezarla.'}</span></div>`;
  const next = Math.min(5 * (r.n + 1), 30);
  return `<div class="racha">🔥<span><b>Racha: ${r.n} ${r.n === 1 ? 'día' : 'días'}</b>${r.hoy ? `Hoy ya contó. Mañana ganas +${next}.` : `Practica hoy y ganas +${next} extra.`}</span></div>`;
}

/* ---------------- puntuación (en pantalla) ---------------- */
const PUNT_K = { acento: 'Acentos', punto: 'Punto y mayúscula', coma: 'La coma', signos: 'Signos ¿? ¡!' };
const PUNT_HINT = {
  acento: ['Di la palabra en voz alta y aplaude cada sílaba. ¿Cuál suena más fuerte?', 'Si suena fuerte al final, lleva acento cuando termina en <b>n</b>, <b>s</b> o vocal. Si suena fuerte tres sílabas antes del final, siempre lleva.'],
  punto: ['Fíjate en la primera letra y en el final de cada oración.', 'Una oración empieza con <b>mayúscula</b> y termina con <b>punto</b>. Los nombres también van con mayúscula.'],
  coma: ['Léela en voz alta: la coma es una pausa chiquita.', 'En una lista va coma entre las cosas, pero no antes de la «y». Y si le hablas a alguien por su nombre, sepáralo con coma.'],
  signos: ['¿Es una pregunta o una exclamación?', 'En español se abren y se cierran: <b>¿…?</b> y <b>¡…!</b>. Y «qué», «dónde», «cuántos» llevan acento cuando preguntan.'],
};
function genPunt(L) {
  const all = LEE.punt.filter(x => x.n <= L), top = all.filter(x => x.n === L);
  const it = Math.random() < .6 && top.length ? pick(top) : pick(all);
  return {
    layout: 'figure', label: 'Puntuación · ' + PUNT_K[it.k], sub: 'Puntuación · ' + PUNT_K[it.k], long: it.k !== 'acento',
    ask: it.k === 'acento' ? '¿Cuál palabra está bien escrita?' : '¿Cuál oración está bien escrita?',
    answer: it.ok, choices: shuffle([it.ok, ...it.bad]), figure: '',
    hints: PUNT_HINT[it.k], solution: `<b>${escH(it.ok)}</b><br>${escH(it.por)}`,
  };
}

/* ---------------- lecturas con audio ---------------- */
const LQ_HINT = {
  'Detalle': 'La respuesta está escrita en la lectura. Búscala con el dedo, renglón por renglón.',
  '¿Qué pasó?': 'Piensa en lo más importante que sucedió. Vuelve a leer y búscalo.',
  '¿Por qué pasó?': 'Busca palabras como «porque», «por eso», «para» o «entonces».',
  'Idea principal': 'La idea principal resume TODA la historia, no solo una parte.',
};
let LR = null, lectAudio = null;
const stopLectAudio = () => { if (lectAudio) { lectAudio.pause(); lectAudio = null; } };
const lectNivel = n => ['', 'Fácil', 'Media', 'Retadora'][n];
function viewLecturas() {
  stopLectAudio(); show('lecturas'); LR = null;
  S.lect = S.lect || {};
  const done = LEE.lecturas.filter(l => S.lect[l.id]).length;
  setNote('Escucha la lectura mientras la sigues con el dedo. Después contesta las preguntas.', 'Lecturas');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2>Lecturas</h2>
    <p class="muted">${done} de ${LEE.lecturas.length} leídas. Cada pregunta bien contestada a la primera vale 10 puntos.</p>
    <ul class="lect-list">${LEE.lecturas.map(l => { const r = S.lect[l.id]; return `<li><button class="lect-item ${r ? 'done' : ''}" data-act="lect" data-id="${l.id}">
      <span class="lect-item__t">${escH(l.titulo)}</span>
      <span class="lect-item__m">${lectNivel(l.nivel)} · ${l.texto.split(/\s+/).length} palabras${r ? ` · <b>${r.ok}/${r.total} a la primera</b>` : ''}</span>
      <span class="lect-item__go" aria-hidden="true">${r ? icon('check') : icon('arrow')}</span></button></li>`; }).join('')}</ul></div>`;
}
function viewLectura(id) {
  stopLectAudio();
  const l = LEE.lecturas.find(x => x.id === id); if (!l) return viewLecturas();
  LR = { l, q: -1, ok: 0, tries: 0, earned: 0, log: [] };
  show('lecturas');
  track('ronda', { tema: 'Lectura: ' + l.titulo });
  setNote('Toca <b>Escuchar</b> y sigue cada palabra con el dedo. Luego léela tú en voz alta.', l.titulo);
  main.innerHTML = `<div class="view lect">
    <div class="bar"><button class="back" data-act="lecturas">${icon('back')} Lecturas</button></div>
    <h2>${escH(l.titulo)}</h2>
    <div class="lect-tools"><button class="btn" data-act="lplay" id="lplay">${icon('vol')} Escuchar</button><span class="muted">${lectNivel(l.nivel)} · ${l.texto.split(/\s+/).length} palabras</span></div>
    <div class="lect-txt" id="ltxt">${escH(l.texto)}</div>
    <div id="lq"><button class="btn" data-act="lstart">Ya la leí: contestar preguntas ${icon('arrow')}</button></div>
  </div>`;
}
function lectPlay() {
  const b = $('#lplay');
  if (lectAudio && !lectAudio.paused) { lectAudio.pause(); if (b) b.innerHTML = `${icon('vol')} Escuchar`; return; }
  if (!lectAudio) { lectAudio = new Audio(`assets/lecturas/${LR.l.id}.mp3`); lectAudio.onended = () => { const x = $('#lplay'); if (x) x.innerHTML = `${icon('again')} Escuchar otra vez`; }; }
  lectAudio.play().catch(() => {});
  if (b) b.innerHTML = `${icon('mute')} Pausa`;
}
function lectQuestion() {
  const l = LR.l, i = ++LR.q; LR.tries = 0;
  if (i >= l.preguntas.length) return lectAbierta();
  const p = l.preguntas[i];
  LR.order = shuffle(p.ops.map((_, k) => k));
  $('#lq').innerHTML = `<div class="lq">
    <p class="lq__k">Pregunta ${i + 1} de ${l.preguntas.length + 1} · ${p.t}</p>
    <p class="lq__q">${escH(p.q)}</p>
    <div class="lq__ops">${LR.order.map(k => `<button class="lq__op" data-act="lans" data-k="${k}">${escH(p.ops[k])}</button>`).join('')}</div>
    <p class="feedback" id="lfb" aria-live="assertive"></p></div>`;
  $('#lq').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
  setNote('Si no te acuerdas, vuelve a leer arriba. ¡Se vale!', p.t);
}
function lectAnswer(btn) {
  const p = LR.l.preguntas[LR.q], k = +btn.dataset.k, ok = k === p.a;
  if (btn.disabled || LR.locked) return;
  track('respuesta', { tema: 'Lectura', sub: 'Lectura · ' + p.t, op: p.q, dio: p.ops[k], correcta: p.ops[p.a], ok, intento: LR.tries + 1 });
  if (ok) {
    LR.locked = true;
    const g = LR.tries === 0 ? 10 : 5; if (LR.tries === 0) LR.ok++;
    LR.earned += g; addPoints(g);
    btn.classList.add('right'); sfx('win'); confetti();
    $('#lfb').textContent = `¡Bien! +${g} puntos`;
    say('correcto');
    setTimeout(() => { LR.locked = false; lectQuestion(); }, reduced ? 700 : 1300);
    return;
  }
  LR.tries++; btn.classList.add('wrong'); btn.disabled = true; sfx('oops');
  if (LR.tries >= 2) {
    LR.locked = true;
    document.querySelectorAll('.lq__op').forEach(b => { b.disabled = true; if (+b.dataset.k === p.a) b.classList.add('right'); });
    $('#lfb').innerHTML = `La respuesta era: <b>${escH(p.ops[p.a])}</b><br><button class="btn" data-act="lnext" style="margin-top:10px">Siguiente pregunta</button>`;
    setNote('Vuelve a leer esa parte para que veas dónde estaba la respuesta.', 'No pasa nada');
  } else {
    $('#lfb').innerHTML = `Todavía no.<span class="hint-m">${LQ_HINT[p.t] || 'Vuelve a leer con calma.'}</span>`;
    setNote(LQ_HINT[p.t] || 'Vuelve a leer con calma.', pick(ENCOURAGE));
    say('intenta');
  }
}
function lectAbierta() {
  const l = LR.l;
  $('#lq').innerHTML = `<div class="lq">
    <p class="lq__k">Pregunta ${l.preguntas.length + 1} de ${l.preguntas.length + 1} · Con tus palabras</p>
    <p class="lq__q">${escH(l.abierta)}</p>
    <textarea id="labierta" rows="4" placeholder="Escribe aquí. Empieza con mayúscula y termina con punto."></textarea>
    <p class="muted" id="lcount" style="margin:6px 0 12px">Escribe al menos 8 palabras.</p>
    <button class="btn" data-act="lfin" id="lfin" disabled>${icon('check')} Terminar lectura</button></div>`;
  const ta = $('#labierta'), words = () => ta.value.trim().split(/\s+/).filter(Boolean).length;
  ta.addEventListener('input', () => { const n = words(); $('#lfin').disabled = n < 8; $('#lcount').textContent = n < 8 ? `Llevas ${n} palabras. Escribe al menos 8.` : '¡Muy bien! Revisa tus puntos, comas y acentos antes de terminar.'; });
  setTimeout(() => ta.focus(), 60);
  setNote('Aquí no hay respuesta correcta: cuéntalo con tus palabras. Papá y mamá lo van a leer.', 'Tu opinión');
}
function lectFinish() {
  const l = LR.l, txt = ($('#labierta')?.value || '').trim().slice(0, 600);
  LR.earned += 10; addPoints(10);
  S.lect = S.lect || {};
  const prev = S.lect[l.id];
  S.lect[l.id] = { ok: Math.max(LR.ok, prev?.ok || 0), total: l.preguntas.length, at: Date.now() };
  S.rounds++; today().rounds++;
  const bono = bumpRacha();
  save();
  track('lectura', { titulo: l.titulo, aciertos: LR.ok, total: l.preguntas.length, pregunta: l.abierta, abierta: txt, ganados: LR.earned + bono });
  stopLectAudio();
  sfx('fanfare'); say(LR.ok === l.preguntas.length ? 'perfecta' : 'ronda');
  setNote(LR.ok >= 3 ? '¡Entendiste muy bien la lectura!' : 'Leer con calma ayuda a entender mejor. ¡Sigue así!', '¡Terminaste!');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="lecturas">${icon('back')} Lecturas</button></div>
    <h2>¡Lectura terminada!</h2>
    <div class="stats">
      <div class="stat"><b>${LR.ok}/${l.preguntas.length}</b><span>a la primera</span></div>
      <div class="stat"><b>+${LR.earned + bono}</b><span>puntos ganados</span></div>
    </div>
    ${rachaMsg(bono)}
    <div class="row-actions" style="margin-top:20px"><button class="btn" data-act="lecturas">${icon('arrow')} Otra lectura</button>
      <button class="btn ghost" data-act="home">${icon('back')} Inicio</button></div></div>`;
  LR = null;
}

/* ---------------- mi cuaderno: escribir a mano y mandar foto ---------------- */
const PAPEL_PTS = { bien: 30, casi: 15 };
const ESTADO_TXT = { pendiente: 'Papá o mamá la van a revisar', bien: '¡Aprobada!', casi: 'Casi: revisa la nota', repetir: 'Hay que repetirla' };
let FOTOS = null;
async function loadFotos() {
  if (!LIVE) return FOTOS || [];
  try { const r = await fetch('/api/fotos', { cache: 'no-store' }); if (r.ok) FOTOS = (await r.json()).fotos || []; } catch {}
  checkGraded(); casaRevisadas();
  return FOTOS || [];
}
function checkGraded() {
  // avisa cuando papá o mamá califican una hoja (los puntos los suma el servidor)
  S.fotosVistas = S.fotosVistas || [];
  const nuevas = (FOTOS || []).filter(f => f.estado !== 'pendiente' && !S.fotosVistas.includes(f.id));
  if (!nuevas.length) return;
  S.fotosVistas.push(...nuevas.map(f => f.id)); saveLocal();
  const f = nuevas[nuevas.length - 1];
  setTimeout(() => syncCloud(false), 300);
  if (document.body.dataset.view === 'home') return;
  setNote(`Revisaron tu hoja «${escH(f.titulo)}»: <b>${ESTADO_TXT[f.estado]}</b>${f.pts ? ` (+${f.pts} puntos)` : ''}.${f.nota ? `<br>«${escH(f.nota)}»` : ''}`, '¡Calificaron tu hoja!');
}
const faltan = e => (e.con.match(/[.,¿?¡!:áéíóú]|\p{Lu}/gu) || []).length; // el texto sin corregir va todo en minúsculas y sin signos
function papelEstado(id) { const f = (FOTOS || []).filter(x => x.clave === id).pop(); return f ? f.estado : null; }
async function viewCuaderno() {
  show('cuaderno');
  setNote('Copia el texto en tu cuaderno y ponle lo que le falta. Luego tómale una foto.', 'Mi cuaderno');
  const paint = () => {
    main.innerHTML = `<div class="view">
      <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
      <h2>Mi cuaderno</h2>
      <p class="muted">Estos textos no tienen puntos, comas, acentos ni mayúsculas. Cópialos en tu cuaderno <b>bien escritos</b>, tómale una foto a tu hoja y mándala. Si te la aprueban ganas <b>${PAPEL_PTS.bien} puntos</b>.</p>
      <p><button class="small-btn" data-act="guia">¿Cómo se usan el punto, la coma y el acento?</button></p>
      <ul class="lect-list">${LEE.papel.map(e => { const st = papelEstado(e.id); return `<li><button class="lect-item ${st === 'bien' ? 'done' : ''}" data-act="papel" data-id="${e.id}">
        <span class="lect-item__t">${escH(e.t)}</span>
        <span class="lect-item__m">${lectNivel(e.n)}${st ? ` · <b class="st-${st}">${ESTADO_TXT[st]}</b>` : ''}</span>
        <span class="lect-item__go" aria-hidden="true">${st === 'bien' ? icon('check') : icon('arrow')}</span></button></li>`; }).join('')}</ul></div>`;
  };
  paint();
  await loadFotos();
  if (document.body.dataset.view === 'cuaderno' && !$('#pfile')) paint();
}
let papelImg = null;
function viewPapel(id) {
  const e = LEE.papel.find(x => x.id === id); if (!e) return viewCuaderno();
  papelImg = null; show('cuaderno');
  const fotos = (FOTOS || []).filter(x => x.clave === id), last = fotos[fotos.length - 1];
  setNote(e.libre ? 'Inventa tus oraciones y revisa cada signo antes de tomar la foto.' : `A este texto le faltan <b>${faltan(e)}</b> cosas: mayúsculas, puntos, comas, acentos o signos. ¡Encuéntralas todas!`, e.t);
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="cuaderno">${icon('back')} Mi cuaderno</button></div>
    <h2>${escH(e.t)}</h2>
    ${last ? `<p class="papel-st st-${last.estado}"><b>${ESTADO_TXT[last.estado]}</b>${last.nota ? ` · «${escH(last.nota)}»` : ''}</p>` : ''}
    <p class="lq__k">${e.libre ? 'Reto' : 'Cópialo en tu cuaderno y corrígelo'}</p>
    <div class="papel-txt">${escH(e.sin)}</div>
    <ol class="papel-pasos"><li>Escríbelo en tu cuaderno con tu mejor letra.</li><li>Pon mayúsculas, puntos, comas, acentos y signos donde van.</li><li>Tómale una foto clara a tu hoja y mándala.</li></ol>
    <label class="foto-zona" id="pzona"><input type="file" id="pfile" accept="image/*" capture="environment" hidden>${icon('flag')}<b>Tomar o elegir foto</b><span class="muted">Que se vea toda la hoja y con buena luz.</span></label>
    <button class="btn" data-act="psend" id="psend" disabled>${icon('check')} Mandar a papá y mamá</button>
    <p class="feedback" id="pfb" aria-live="polite"></p></div>`;
  $('#pfile').addEventListener('change', async ev => {
    const f = ev.target.files[0]; if (!f) return;
    try { papelImg = await shrinkImage(f); $('#pzona').innerHTML = `<img src="${papelImg}" alt="Foto de tu hoja"><span class="muted">Toca para cambiar la foto</span>`; $('#pzona').appendChild(ev.target); $('#psend').disabled = false; }
    catch { $('#pfb').textContent = 'No se pudo abrir la foto. Intenta con otra.'; }
  });
  LR = { papel: e };
}
function shrinkImage(file) {
  return new Promise((ok, fail) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const m = 1600, s = Math.min(1, m / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .8)); };
    img.onerror = () => { URL.revokeObjectURL(url); fail(); };
    img.src = url;
  });
}
async function papelSend() {
  const e = LR?.papel; if (!e || !papelImg) return;
  const b = $('#psend'); b.disabled = true; $('#pfb').textContent = 'Mandando…';
  const id = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  try {
    if (!LIVE) throw new Error('local');
    const r = await fetch('/api/fotos', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ foto: { id, clave: e.id, titulo: e.t, img: papelImg } }) });
    if (!r.ok) throw new Error('up');
    FOTOS = (await r.json()).fotos || FOTOS;
    track('foto', { titulo: e.t });
    sfx('win');
    setNote('¡Listo! Papá o mamá la van a revisar. Cuando la aprueben te llegan tus puntos.', '¡Foto enviada!');
    $('#pfb').innerHTML = `¡Foto enviada! <button class="btn ghost" data-act="cuaderno" style="margin-left:8px">Ver mi cuaderno</button>`;
    papelImg = null;
  } catch { b.disabled = false; $('#pfb').textContent = 'No se pudo mandar. Revisa el internet e intenta otra vez.'; }
}

/* ---------------- guía: el punto, la coma y el acento ---------------- */
function viewGuia() {
  show('guia');
  setNote('Lee cada tarjeta y fíjate en los ejemplos. Lo marcado en color es lo importante.', 'Aprende');
  const m = s => s.replace(/\[(.+?)\]/g, '<mark>$1</mark>');
  main.innerHTML = `<div class="view guia">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2>El punto, la coma y el acento</h2>
    <article class="gcard" style="--c:var(--azul)"><img class="gcard__img" src="assets/signos/punto.webp" alt="El punto, con carita feliz" width="200" height="200" loading="lazy"><div>
      <h3>El punto</h3>
      <p>El punto dice: <b>«aquí se acaba una idea»</b>. Al leer, haces una pausa larga.</p>
      <ul><li>Va al <b>final de cada oración</b>.</li><li>Después del punto, la siguiente palabra empieza con <b>mayúscula</b>.</li><li>Los nombres de personas, mascotas y ciudades también llevan mayúscula.</li></ul>
      <p class="gej">${m('[L]una tiene hambre[.] [Q]uiere sus croquetas[.]')}</p>
      <p class="gej">${m('[I]ñigo vive en [T]ijuana[.]')}</p>
      <p class="gtruco"><b>Truco:</b> si al leer en voz alta respiras y cambias de tema, ahí va un punto.</p></div></article>
    <article class="gcard" style="--c:var(--naranja)"><img class="gcard__img" src="assets/signos/coma.webp" alt="La coma, guiñando un ojo" width="200" height="200" loading="lazy"><div>
      <h3>La coma</h3>
      <p>La coma es una <b>pausa chiquita</b>. Sirve para no mezclar las cosas.</p>
      <ul><li><b>En listas:</b> va entre las cosas, pero <b>no antes de la «y»</b>.</li><li><b>Cuando le hablas a alguien</b> por su nombre: el nombre se separa con coma.</li><li><b>Para decir cuándo:</b> «Después de comer, …».</li></ul>
      <p class="gej">${m('Compré manzanas[,] peras[,] uvas y plátanos.')}</p>
      <p class="gej">${m('Luna[,] ¡ven acá!')}</p>
      <p class="gej">${m('Después de la escuela[,] hice mi tarea.')}</p>
      <p class="gtruco"><b>Truco:</b> lee la oración en voz alta. Donde haces una pausa cortita, probablemente va una coma.</p></div></article>
    <article class="gcard" style="--c:var(--verde)"><p class="gcard__sym">´</p><div>
      <h3>El acento</h3>
      <p>Todas las palabras tienen una sílaba que <b>suena más fuerte</b>. A veces esa sílaba lleva una rayita: el <b>acento</b> (tilde).</p>
      <p><b>Paso 1:</b> di la palabra y aplaude cada sílaba. <b>Paso 2:</b> encuentra la que suena más fuerte.</p>
      <ul>
        <li><b>Fuerte al final</b> (ca-<b>MIÓN</b>): lleva acento si termina en <b>n</b>, <b>s</b> o vocal. ${m('camió[n], papá, compás')}. Pero «re-<b>LOJ</b>» y «fe-<b>LIZ</b>» no llevan.</li>
        <li><b>Fuerte en la penúltima</b> (<b>ÁR</b>-bol): lleva acento si <b>NO</b> termina en n, s o vocal. ${m('ár[b]ol, lápi[z], fáci[l]')}. Pero «<b>ME</b>-sa» y «e-<b>XA</b>-men» no llevan.</li>
        <li><b>Fuerte tres sílabas antes del final</b> (<b>MÚ</b>-si-ca): ¡<b>siempre</b> lleva acento! ${m('m[ú]sica, p[á]jaro, s[á]bado')}</li>
      </ul>
      <p class="gej">${m('¿[Qué] quieres? ¿[Dónde] está Luna? ¿[Cuántos] años tienes?')}</p>
      <p class="gtruco"><b>Truco:</b> «qué», «dónde», «cómo» y «cuántos» llevan acento cuando preguntan o se admiran.</p></div></article>
    <article class="gcard" style="--c:var(--azul)"><img class="gcard__img" src="assets/signos/interrogacion.webp" alt="Los signos de interrogación ¿ y ?" width="200" height="200" loading="lazy"><div>
      <h3>Signos de interrogación ¿?</h3>
      <p>Se usan para <b>preguntar</b>. En español van al principio <b>y</b> al final: el de inicio va al revés.</p>
      <p class="gej">${m('[¿]Vamos al parque[?]')}</p><p class="gej">${m('[¿]Cómo se llama tu perrita[?]')}</p>
      <p class="gtruco"><b>Truco:</b> si tu voz sube al final, es pregunta.</p></div></article>
    <article class="gcard" style="--c:#e0566a"><img class="gcard__img" src="assets/signos/exclamacion.webp" alt="Los signos de exclamación ¡ y !" width="200" height="200" loading="lazy"><div>
      <h3>Signos de exclamación ¡!</h3>
      <p>Se usan cuando algo se dice con <b>emoción</b>: alegría, sorpresa, enojo o susto. También se abren y se cierran.</p>
      <p class="gej">${m('[¡]Qué bonito día[!]')}</p><p class="gej">${m('[¡]Ganamos el partido[!]')}</p>
      <p class="gtruco"><b>Truco:</b> si lo dirías gritando o muy emocionado, lleva ¡!.</p></div></article>
    <h3 class="gmas">Más signos</h3>
    <p class="muted">Estos los vas a ver en tus libros. Poco a poco los vas a usar tú también.</p>
    <div class="gmini">
      ${[
        ['suspensivos', 'Puntos suspensivos …', 'Son tres puntos. Dejan la idea en suspenso, como cuando te quedas pensando.', 'Abrí la caja y adentro había[…]'],
        ['dospuntos', 'Dos puntos :', 'Avisan que viene algo: una lista, una explicación o lo que alguien dijo.', 'Traje tres cosas[:] lápiz, goma y regla.'],
        ['comillas', 'Comillas « »', 'Encierran las palabras exactas que dijo alguien.', 'Luna ladró como diciendo [«]¡quiero jugar![»]'],
        ['parentesis', 'Paréntesis ( )', 'Guardan un dato extra que se puede leer aparte.', 'Mi perrita [(]se llama Luna[)] es muy traviesa.'],
        ['guion', 'Guion -', 'Es corto. Une dos palabras, o corta una palabra que no cabe al final del renglón.', 'Comimos comida chino[-]mexicana.'],
        ['raya', 'Raya —', 'Es más larga que el guion. Marca quién habla en un diálogo.', '[—]Iñigo, ven a cenar [—]dijo mamá.'],
        ['puntoycoma', 'Punto y coma ;', 'Es una pausa más larga que la coma, pero más corta que el punto.', 'Llovió mucho[;] por eso no salimos.'],
        ['corchetes', 'Corchetes [ ]', 'Se parecen al paréntesis. Se usan casi siempre en libros y en matemáticas.', '2 × [3 + 4] = 14'],
      ].map(([n, t, d, e]) => `<article class="gmini__c"><img src="assets/signos/${n}.webp" alt="${t}" width="160" height="160" loading="lazy"><h4>${t}</h4><p>${d}</p><p class="gej">${n === 'corchetes' ? e : m(e)}</p></article>`).join('')}
    </div>
    <div class="row-actions" style="margin-top:24px"><button class="btn" data-act="start" data-topic="punt">${icon('arrow')} Practicar puntuación</button>
      <button class="btn ghost" data-act="cuaderno">${icon('flag')} Escribir en mi cuaderno</button></div>
  </div>`;
}

document.addEventListener('change', e => { const k = e.target.dataset?.casaFoto; if (k && e.target.files[0]) casaFoto(k, e.target.files[0]); });
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-casa-form]')) return;
  e.preventDefault();
  const v = ($('#casaGr')?.value || '').trim();
  if (v.split(/\s+/).filter(Boolean).length < 2) { $('#casaGr').placeholder = 'Escribe por qué estás agradecido (2 palabras o más)'; $('#casaGr').focus(); return; }
  casaMark('gracias', v.slice(0, 200));
});
/* ---------------- events ---------------- */
let resetArmed = false;
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act;
  ctx(); // unlock audio on first gesture
  if (a !== 'key' && a !== 'check' && a !== 'choose') sfx('tap');
  if (a === 'home') { R = null; LR = null; stopLectAudio(); viewHome(); }
  else if (a === 'start') { const fromHome = document.body.dataset.view === 'home'; newRound(t.dataset.topic); say('empezar'); if (fromHome) { viewPlay(); const sh = $('#sheet'); sh.classList.remove('enter'); void sh.offsetWidth; sh.classList.add('enter'); } else turnPage(viewPlay); }
  else if (a === 'topics') document.getElementById('temas').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  else if (a === 'key') press(t.dataset.k, t);
  else if (a === 'cell') { if (R && !R.locked && R.cells) { R.cur = +t.dataset.i; sfx('tap'); refreshAnswer(); } }
  else if (a === 'check') { if (R.input) check(R.input); }
  else if (a === 'choose') {
    if (R.locked) return;
    if (R.exam) t.classList.add('picked'); else if (t.dataset.v !== R.p.answer) t.classList.add('wrong'), (t.disabled = true);
    check(t.dataset.v);
  }
  else if (a === 'listen') speakEn(t.dataset.w);
  else if (a === 'next') { R.locked = true; document.body.classList.remove('win'); advance(); }
  else if (a === 'sound') { S.settings.sound = !S.settings.sound; save(); renderTools(); }
  else if (a === 'robux') viewRobux();
  else if (a === 'jornada') viewJornada();
  else if (a === 'lecturas') viewLecturas();
  else if (a === 'lect') viewLectura(t.dataset.id);
  else if (a === 'lplay') lectPlay();
  else if (a === 'lstart') { t.remove(); lectQuestion(); }
  else if (a === 'lans') lectAnswer(t);
  else if (a === 'lnext') { LR.locked = false; lectQuestion(); }
  else if (a === 'lfin') lectFinish();
  else if (a === 'cuaderno') viewCuaderno();
  else if (a === 'papel') viewPapel(t.dataset.id);
  else if (a === 'psend') papelSend();
  else if (a === 'guia') viewGuia();
  else if (a === 'casa') casaMark(t.dataset.k);
  else if (a === 'nopen' || a === 'nans' || a === 'nop') newsAct(a, t);
  else if (a === 'exam') startExam();
  else if (a === 'examres') viewExamResults();
  else if (a === 'ncat') { newsCat = t.dataset.c; document.querySelectorAll('.nchip').forEach(b => { const on = b.dataset.c === newsCat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); renderNews(); }
  else if (a === 'parent') viewParent();
  else if (a === 'lock') { unlocked = false; viewHome(); }
  else if (a === 'adddato') { readDatos(); S.settings.datos.push({ q: '', a: '' }); save(); viewParent(); setTimeout(() => { const l = [...document.querySelectorAll('[data-dq]')].pop(); l && l.focus(); }); }
  else if (a === 'deldato') { readDatos(); S.settings.datos.splice(+t.dataset.i, 1); save(); viewParent(); }
  else if (a === 'addpts') { addPoints(100); viewParent('Le regalaste 100 puntos.'); }
  else if (a === 'reset') {
    if (!resetArmed) { resetArmed = true; t.textContent = 'Toca otra vez para confirmar'; setTimeout(() => { resetArmed = false; if ($('#resetBtn')) $('#resetBtn').textContent = 'Borrar todo el progreso'; }, 4000); return; }
    const keep = S.settings; S = structuredClone(DEFAULT); S.settings = keep; save(); setMarker(); viewParent('Progreso borrado.');
  }
});
function press(k, btn) {
  if (!R || R.locked) return;
  if (btn) { btn.classList.add('hit'); setTimeout(() => btn.classList.remove('hit'), 90); }
  sfx('tap');
  if (R.cells) {
    const c = R.cells;
    if (k === 'del') { if (c[R.cur]) c[R.cur] = ''; else if (R.cur < c.length - 1) { R.cur++; c[R.cur] = ''; } }
    else if (k === 'clr') { c.fill(''); R.cur = c.length - 1; }
    else if (k === 'left') R.cur = Math.max(0, R.cur - 1);
    else if (k === 'right') R.cur = Math.min(c.length - 1, R.cur + 1);
    else {
      c[R.cur] = k;
      // siguiente casilla vacía hacia la izquierda; si ya no hay, hacia la derecha (por si escribe de izquierda a derecha)
      let nx = -1;
      for (let i = R.cur - 1; i >= 0; i--) if (!c[i]) { nx = i; break; }
      if (nx < 0) for (let i = R.cur + 1; i < c.length; i++) if (!c[i]) { nx = i; break; }
      if (nx >= 0) R.cur = nx;
    }
    refreshAnswer(); return;
  }
  if (k === 'del') R.input = R.input.slice(0, -1);
  else if (k === 'clr') R.input = '';
  else if (R.input.length < 4) R.input = (R.input + k).replace(/^0+(?=\d)/, '');
  refreshAnswer();
}
document.addEventListener('keydown', e => {
  if (!R || e.target.matches('input')) return;
  if (R.p.layout === 'figure') {
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4) { const b = document.querySelectorAll('.choice')[n - 1]; if (b && !b.disabled) b.click(); }
    return;
  }
  if (/^\d$/.test(e.key)) press(e.key, [...document.querySelectorAll('.key')].find(b => b.dataset.k === e.key));
  else if (e.key === 'Backspace') press('del');
  else if (e.key === 'ArrowLeft' && R.cells) press('left');
  else if (e.key === 'ArrowRight' && R.cells) press('right');
  else if (e.key === 'Enter' && R.input && !R.locked) { e.preventDefault(); check(R.input); }
});

renderTools();
viewHome();
calmVideos();
track('abrir');
window.__inigoReady = true;
syncCloud(false);
setInterval(() => { if (document.visibilityState === 'visible') { track('pulso'); syncCloud(false); loadFotos(); } }, 20000);
setTimeout(loadFotos, 1500);
document.addEventListener('visibilitychange', () => { track('pulso', { vista: document.visibilityState === 'visible' ? document.body.dataset.view : 'fuera' }); if (document.visibilityState === 'visible') syncCloud(false); else syncCloud(true); });
// greet once per visit, after the first tap (browsers block audio before it)
document.addEventListener('pointerdown', e => { if (!e.target.closest('[data-act=start]')) say('bienvenida'); }, { once: true });
})();
