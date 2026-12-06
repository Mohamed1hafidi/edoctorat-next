import { apiJson, jsonHeaders } from '@/lib/api';
import type { Calendrier } from '@/models/Calendrier';

export function fetchCalendrier(): Promise<Calendrier[]> {
  return apiJson<Calendrier[]>('/api/get-calendrier/');
}

export function updateCalendrier(
  calendrierId: number,
  dateDebut: string,
  dateFin: string
): Promise<Calendrier> {
  return apiJson<Calendrier>(`/api/update-canlendrier/${calendrierId}/`, {
    method: 'PATCH',
    headers: jsonHeaders(),
    body: JSON.stringify({ dateDebut, dateFin }),
  });
}
