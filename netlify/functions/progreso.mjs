// Progreso de Iñigo en la nube: el mismo en cualquier dispositivo.
// Se fusiona tomando el valor más alto de cada dato (los puntos y Robux solo suben),
// así dos dispositivos jugando a la vez no se pisan.
import { getStore } from '@netlify/blobs';

// Si el progreso en la nube está vacío, lo reconstruye con el historial (puntos reportados y vales canjeados),
// igual que hace la página de Iñigo al migrar, para no esperar a que abra su dispositivo.
async function bootstrap(store, prog) {
  if (prog.updatedAt) return prog; // ya lo subió algún dispositivo de Iñigo
  const ev = (await store.get('eventos', { type: 'json' })) || [];
  const vales = (await store.get('vales', { type: 'json' })) || [];
  const pts = ev.reduce((m, e) => Math.max(m, +e.puntos || 0), 0);
  if (!pts && !vales.length) return prog;
  const cfg = (await store.get('config', { type: 'json' })) || { rp: 100, rr: 80 };
  const valesRobux = vales.reduce((a, v) => a + (+v.robux || 0), 0);
  const c = { points: pts, earned: pts + vales.length * 100, rounds: ev.filter(e => e.t === 'fin').length, robux: pts * cfg.rr / cfg.rp + valesRobux };
  const p = { ...prog, epoch: 1, levels: prog.levels || {}, boot: true };
  for (const k of Object.keys(c)) p[k] = Math.max(p[k] || 0, c[k]);
  await store.setJSON('progreso', p);
  return p;
}

const EPOCH = 1; // subirlo reinicia el progreso de todos los dispositivos
const NUM = ['points', 'earned', 'rounds', 'robux'];

export default async (req) => {
  const store = getStore({ name: 'inigo', consistency: 'strong' });
  let prog = (await store.get('progreso', { type: 'json' })) || { epoch: EPOCH, levels: {} };
  if (prog.epoch !== EPOCH) prog = { epoch: EPOCH, levels: {} };
  prog = await bootstrap(store, prog);

  if (req.method === 'POST') {
    const body = await req.json().catch(() => null);
    const p = body && body.progreso;
    if (p && p.epoch === EPOCH) {
      for (const k of NUM) if (typeof p[k] === 'number' && isFinite(p[k]) && p[k] >= 0) prog[k] = Math.max(prog[k] || 0, Math.min(p[k], 1e7));
      for (const [k, v] of Object.entries(p.levels || {})) if (typeof v === 'number' && v >= 1 && v <= 3) prog.levels[k] = Math.max(prog.levels[k] || 1, v);
      const r = p.racha, cur = prog.racha;
      if (r && /^\d{4}-\d{2}-\d{2}$/.test(r.day || '') && Number.isInteger(r.n) && r.n >= 0 && r.n < 4000 && (!cur || r.day > cur.day || (r.day === cur.day && r.n > cur.n))) prog.racha = { n: r.n, day: r.day };
      prog.lect = prog.lect || {};
      for (const [k, v] of Object.entries(p.lect || {})) if (/^[a-z]{2,20}$/.test(k) && Number.isInteger(v) && v >= 0 && v <= 10) prog.lect[k] = Math.max(prog.lect[k] ?? 0, v);
      prog.updatedAt = Date.now();
      await store.setJSON('progreso', prog);
    }
  }
  const config = (await store.get('config', { type: 'json' })) || { rp: 100, rr: 80 };
  const pagos = (await store.get('pagos', { type: 'json' })) || [];
  const vales = (await store.get('vales', { type: 'json' })) || [];
  const pagado = pagos.reduce((a, x) => a + (+x.robux || 0), 0) + vales.filter(v => v.paid).reduce((a, v) => a + (+v.robux || 0), 0);
  return Response.json({ progreso: prog, config, pagado }, { headers: { 'cache-control': 'no-store' } });
};

export const config = { path: '/api/progreso' };
