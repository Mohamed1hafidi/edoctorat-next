import { apiJson } from '@/lib/api';
import type { Postuler } from '@/models/Postuler';
import type Result from '@/models/Result';

export function fetchPoleCandidats(
  offset: number | undefined = undefined
): Promise<Result<Postuler>> {
  let url = '/api/get-all-candidats/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Postuler>>(url);
}
