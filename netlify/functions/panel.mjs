// Panel de papá: estado en vivo, historial y vales. Protegido con PIN (variable PAPA_PIN).
import { getStore } from '@netlify/blobs';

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
    if (body.accion === 'borrar') { await store.setJSON('eventos', []); return Response.json({ ok: true }); }
    return Response.json({ error: 'Acción desconocida' }, { status: 400 });
  }

  const [estado, eventos, vales] = await Promise.all([
    store.get('estado', { type: 'json' }), store.get('eventos', { type: 'json' }), store.get('vales', { type: 'json' }),
  ]);
  return Response.json({ ahora: Date.now(), estado: estado || {}, eventos: eventos || [], vales: vales || [] });
};

export const config = { path: '/api/panel' };
