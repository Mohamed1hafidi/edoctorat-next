import { apiJson, jsonHeaders } from '@/lib/api';
import type { Notification } from '@/models/Notification';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';

export function getNotifications(): Promise<Result<Notification>> {
  return apiJson<Result<Notification>>('/api/get-candidat-notifications/');
}

export function sendSubjectChosen(x: any): Promise<Sujet> {
  return apiJson<Sujet>(`/api/add-inscription/${x['sujet'].id}/`, {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify(x),
  });
}
