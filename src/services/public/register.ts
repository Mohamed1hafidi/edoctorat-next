import { apiFetch, apiJson, jsonHeaders } from '@/lib/api';
import { clearCredentials } from '@/lib/auth';
import type PreRegistration from '@/models/PreRegistration';

export function verifyToken(token: string): Promise<PreRegistration> {
  return apiJson<PreRegistration>('/api/verify-token/', {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify({ token }),
  });
}

export function registerCandidat(payload: object): Promise<string> {
  clearCredentials();
  return new Promise((resolve, reject) => {
    apiFetch('/api/register/candidat/', {
      method: 'POST',
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) {
          reject('An error occured');
          return;
        }
        resolve('Account created successfully');
      })
      .catch(() => reject('An error occured'));
  });
}
