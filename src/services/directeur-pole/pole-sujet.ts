import { apiJson } from '@/lib/api';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';

export function fetchPoleSujets(
  offset: number | undefined = undefined
): Promise<Result<Sujet>> {
  let url = '/api/get-all-sujets/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Sujet>>(url);
}
