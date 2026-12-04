// Panel de papá: estado en vivo, historial y vales. Protegido con PIN (variable PAPA_PIN).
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

// Reinicio pedido por los papás: subir este número borra actividad, estado y vales una sola vez.
const RESET_V = '1';
async function ensureReset(store) {
  if ((await store.get('resetV')) === RESET_V) return;
  await store.setJSON('eventos', []); await store.setJSON('estado', {}); await store.setJSON('vales', []);
  await store.set('resetV', RESET_V);
}

export default async (req) => {
  const pin = process.env.PAPA_PIN || '4827';
  if (req.headers.get('x-pin') !== pin) return Response.json({ error: 'PIN incorrecto' }, { status: 401 });
  const store = getStore({ name: 'inigo', consistency: 'strong' });
  await ensureReset(store);

  if (req.method === 'POST') {
    const body = await req.json().catch(() => ({}));
    if (body.accion === 'pagar' && body.code) {
      const v = (await store.get('vales', { type: 'json' })) || [];
      const x = v.find(x => x.code === body.code); if (x) { x.paid = true; x.paidAt = Date.now(); }
      await store.setJSON('vales', v);
      return Response.json({ ok: true });
    }
    if (body.accion === 'pago') {
      const r = Math.round(+body.robux);
      if (!(r > 0 && r < 1e6)) return Response.json({ error: 'Cantidad inválida' }, { status: 400 });
      const pagos = (await store.get('pagos', { type: 'json' })) || [];
      pagos.push({ robux: r, at: Date.now() }); await store.setJSON('pagos', pagos);
      return Response.json({ ok: true });
    }
    if (body.accion === 'config') {
      const rp = Math.round(+body.rp), rr = Math.round(+body.rr);
      if (!(rp >= 10 && rr >= 1)) return Response.json({ error: 'Revisa los números' }, { status: 400 });
      await store.setJSON('config', { rp, rr });
      return Response.json({ ok: true });
    }
    if (body.accion === 'borrar') { await store.setJSON('eventos', []); return Response.json({ ok: true }); }
    return Response.json({ error: 'Acción desconocida' }, { status: 400 });
  }

  const [estado, eventos, vales, progreso, config, pagos] = await Promise.all([
    store.get('estado', { type: 'json' }), store.get('eventos', { type: 'json' }), store.get('vales', { type: 'json' }),
    store.get('progreso', { type: 'json' }), store.get('config', { type: 'json' }), store.get('pagos', { type: 'json' }),
  ]);
  return Response.json({ ahora: Date.now(), estado: estado || {}, eventos: eventos || [], vales: vales || [],
    progreso: await bootstrap(store, progreso || { epoch: 1, levels: {} }), config: config || { rp: 100, rr: 80 }, pagos: pagos || [] });
};

export const config = { path: '/api/panel' };
