// La página de Iñigo pregunta qué vales ya pagó papá (solo códigos, sin datos privados).
import { getStore } from '@netlify/blobs';

export default async () => {
  const v = (await getStore({ name: 'inigo', consistency: 'strong' }).get('vales', { type: 'json' })) || [];
  return Response.json(v.filter(x => x.paid).map(x => x.code), { headers: { 'cache-control': 'no-store' } });
};

export const config = { path: '/api/pagados' };
