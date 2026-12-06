import { apiJson } from '@/lib/api';
import type { Commission } from '@/models/Commission';
import type Result from '@/models/Result';

export function getCommissions(
  offset: number | undefined = undefined
): Promise<Result<Commission>> {
  let url = '/api/get-all-commissions/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Commission>>(url);
}
