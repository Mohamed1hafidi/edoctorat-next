import { apiFetch, apiJson, jsonHeaders } from '@/lib/api';
import type { Postuler } from '@/models/Postuler';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';

function bodyInit(data: any, method: string): RequestInit {
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    return { method, body: data };
  }
  return { method, headers: jsonHeaders(), body: JSON.stringify(data) };
}

export function getPublishedSubjects(
  offset: number | undefined = undefined
): Promise<Result<Sujet>> {
  let url = '/api/get-published-subjects/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Sujet>>(url);
}

export function getSelectedSubjects(): Promise<Result<Postuler>> {
  return apiJson<Result<Postuler>>('/api/candidat-postules/');
}

export function postuler(sujet: number): Promise<boolean | Postuler> {
  return apiJson<Postuler>('/api/candidat-postules/', {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify({ sujet }),
  })
    .then((d) => ({
      ...d,
      sujet: { id: d['sujet'] as unknown as number } as Sujet,
    }))
    .catch(() => false);
}

export async function deletePostule(id: number): Promise<boolean> {
  try {
    const res = await apiFetch(`/api/candidat-postules/${id}`, {
      method: 'DELETE',
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function updatePostuler(PThese: any, sujet: number): Promise<Postuler> {
  return apiJson<Postuler>(
    `/api/candidat-postules/${sujet}/`,
    bodyInit(PThese, 'PATCH')
  );
}
