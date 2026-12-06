import { apiJson } from '@/lib/api';
import type { Inscription } from '@/models/Inscription';
import type Result from '@/models/Result';

export function fetchPoleInscriptions(
  offset: number | undefined = undefined
): Promise<Result<Inscription>> {
  let url = '/api/get-all-inscriptions/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Inscription>>(url);
}
