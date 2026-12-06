import { apiFetch, jsonHeaders } from '@/lib/api';

export async function requestPasswordReset(email: string): Promise<boolean> {
  try {
    const res = await apiFetch('/api/request-password-reset/', {
      method: 'POST',
      headers: jsonHeaders(),
      body: JSON.stringify({
        email,
        redirectUrl: `${window.location.origin}/home/candidat/perform-reset`,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function resetPassword(
  password: string,
  token: string
): Promise<boolean> {
  try {
    const res = await apiFetch('/api/perform-password-reset/', {
      method: 'PATCH',
      headers: jsonHeaders(),
      body: JSON.stringify({ password, token }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
