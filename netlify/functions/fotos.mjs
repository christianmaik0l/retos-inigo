// Fotos de las hojas que Iñigo escribe a mano (puntuación y acentos).
//   GET            → lista (sin imágenes)
//   GET ?id=…      → la imagen
//   POST {foto}    → sube una foto nueva (queda «pendiente»)
//   PATCH {id, estado, nota} + encabezado x-pin → califica: bien (+30), casi (+15) o repetir (0).
//   Los puntos se suman directo al progreso en la nube, así llegan a cualquier dispositivo una sola vez.
import { getStore } from '@netlify/blobs';

const MAX_IMG = 4_000_000;
const PTS = { bien: 30, casi: 15, repetir: 0 };
const PTS_CASA = { bien: 2.5, repetir: 0 }; // evidencia de actividades en casa (cama, Luna)
const sinCache = { 'cache-control': 'no-store' };
const txt = (v, n) => String(v ?? '').slice(0, n);

export default async (req) => {
  const store = getStore({ name: 'inigo', consistency: 'strong' });
  const url = new URL(req.url);
  const lista = (await store.get('fotos-indice', { type: 'json' })) || [];

  if (req.method === 'GET') {
    const id = url.searchParams.get('id');
    if (!id) return Response.json({ fotos: lista }, { headers: sinCache });
    const dataUrl = await store.get(`foto-${id}`);
    const m = dataUrl && /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(dataUrl);
    if (!m) return new Response('No encontrada', { status: 404 });
    return new Response(Buffer.from(m[2], 'base64'), { headers: { 'content-type': m[1], 'cache-control': 'private, max-age=31536000, immutable' } });
  }

  if (req.method === 'POST') {
    const body = await req.json().catch(() => null);
    const f = body?.foto;
    if (!f || !/^[a-z0-9-]{6,40}$/i.test(f.id || '') || typeof f.img !== 'string' || !f.img.startsWith('data:image/')) return Response.json({ error: 'Foto inválida' }, { status: 400 });
    if (f.img.length > MAX_IMG) return Response.json({ error: 'Foto demasiado grande' }, { status: 413 });
    if (!lista.some(x => x.id === f.id)) {
      await store.set(`foto-${f.id}`, f.img);
      lista.push({ id: f.id, at: Date.now(), clave: txt(f.clave, 40), titulo: txt(f.titulo, 120), dia: txt(f.dia, 10), estado: 'pendiente', nota: '', pts: 0 });
      await store.setJSON('fotos-indice', lista);
    }
    return Response.json({ ok: true, fotos: lista }, { headers: sinCache });
  }

  if (req.method === 'PATCH') {
    if (req.headers.get('x-pin') !== (process.env.PAPA_PIN || '4827')) return Response.json({ error: 'PIN incorrecto' }, { status: 401 });
    const body = await req.json().catch(() => ({}));
    const x = lista.find(y => y.id === body.id);
    const tabla = x && x.clave.startsWith('casa-') ? PTS_CASA : PTS;
    if (!x || !(body.estado in tabla)) return Response.json({ error: 'Datos inválidos' }, { status: 400 });
    const antes = x.pts || 0, ahora = tabla[body.estado];
    x.estado = body.estado; x.nota = txt(body.nota, 300); x.pts = ahora; x.revisada = Date.now();
    // las fotos de casa se borran en cuanto se revisan (solo queda el registro); las del cuaderno se conservan
    if (x.clave.startsWith('casa-') && !x.borrada) { await store.delete(`foto-${x.id}`); x.borrada = true; }
    await store.setJSON('fotos-indice', lista);
    const delta = ahora - antes; // si cambia de calificación, solo se ajusta la diferencia (y nunca se quita lo ya ganado)
    if (delta > 0) {
      const prog = (await store.get('progreso', { type: 'json' })) || { epoch: 1, levels: {} };
      const cfg = (await store.get('config', { type: 'json' })) || { rp: 100, rr: 80 };
      prog.points = (prog.points || 0) + delta; prog.earned = (prog.earned || 0) + delta;
      prog.robux = (prog.robux || 0) + delta * cfg.rr / cfg.rp; prog.updatedAt = Date.now();
      await store.setJSON('progreso', prog);
    }
    const ev = (await store.get('eventos', { type: 'json' })) || [];
    ev.push({ t: 'calificada', at: Date.now(), titulo: x.titulo, estado: x.estado, nota: x.nota, pts: ahora });
    await store.setJSON('eventos', ev.slice(-8000));
    return Response.json({ ok: true, fotos: lista }, { headers: sinCache });
  }

  return new Response('Método no permitido', { status: 405 });
};

export const config = { path: '/api/fotos' };
