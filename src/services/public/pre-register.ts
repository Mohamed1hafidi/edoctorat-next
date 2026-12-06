import { apiFetch, jsonHeaders } from '@/lib/api';
import { clearCredentials } from '@/lib/auth';

export async function makeConfirmationEmailRequest(
  email: string,
  nom: string,
  prenom: string
): Promise<void> {
  clearCredentials();
  const res = await apiFetch('/api/confirm-email/', {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify({
      email,
      nom,
      prenom,
      origin: `${window.location.origin}/home/candidat/register`,
    }),
  });
  if (!res.ok) {
    const error: any = new Error(`Request failed with status ${res.status}`);
    error.status = res.status;
    throw error;
  }
}
