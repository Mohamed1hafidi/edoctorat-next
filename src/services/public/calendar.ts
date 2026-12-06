import { apiJson } from '@/lib/api';
import type { Calendrier } from '@/models/Calendrier';

export function getCalenders(): Promise<Calendrier[]> {
  return apiJson<Calendrier[]>('/api/get-calendrier/');
}
