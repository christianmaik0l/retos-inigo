// Progreso de Iñigo en la nube: el mismo en cualquier dispositivo.
// Se fusiona tomando el valor más alto de cada dato (los puntos y Robux solo suben),
// así dos dispositivos jugando a la vez no se pisan.
import { getStore } from '@netlify/blobs';

const EPOCH = 1; // subirlo reinicia el progreso de todos los dispositivos
const NUM = ['points', 'earned', 'rounds', 'robux'];

export default async (req) => {
  const store = getStore({ name: 'inigo', consistency: 'strong' });
  let prog = (await store.get('progreso', { type: 'json' })) || { epoch: EPOCH, levels: {} };
  if (prog.epoch !== EPOCH) prog = { epoch: EPOCH, levels: {} };

  if (req.method === 'POST') {
    const body = await req.json().catch(() => null);
    const p = body && body.progreso;
    if (p && p.epoch === EPOCH) {
      for (const k of NUM) if (typeof p[k] === 'number' && isFinite(p[k]) && p[k] >= 0) prog[k] = Math.max(prog[k] || 0, Math.min(p[k], 1e7));
      for (const [k, v] of Object.entries(p.levels || {})) if (typeof v === 'number' && v >= 1 && v <= 3) prog.levels[k] = Math.max(prog.levels[k] || 1, v);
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
