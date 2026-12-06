import { apiJson, jsonHeaders } from '@/lib/api';
import type { Postuler } from '@/models/Postuler';
import type Result from '@/models/Result';

export function fetchScolariteCandidats(
  offset: number | undefined = undefined
): Promise<Result<Postuler>> {
  let url = '/api/scolarite/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Postuler>>(url);
}

export function updateValider(valider: object, id: number): Promise<any> {
  return apiJson(`/api/scolarite/${id}/`, {
    method: 'PATCH',
    headers: jsonHeaders(),
    body: JSON.stringify(valider),
  });
}
