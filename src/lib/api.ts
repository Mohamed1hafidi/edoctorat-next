import { environment } from './environment';
import { REFRESH_TOKEN_KEY, TOKEN_KEY } from './constants';

type RefreshResponse = { access: string };

function isBrowser() {
  return typeof window !== 'undefined';
}

export function getAuthToken(): string | null {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function updateAuthToken(token: string) {
  if (!isBrowser()) return;
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearTokens() {
  if (!isBrowser()) return;
  window.localStorage.clear();
}

let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;

export function refreshAuthToken(): Promise<string | null> {
  if (isRefreshing && refreshPromise) return refreshPromise;
  isRefreshing = true;
  const rtk = getRefreshToken();
  refreshPromise = fetch(`${environment.API_URL}/api/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh: rtk }),
  })
    .then(async (res) => {
      if (!res.ok) {
        clearTokens();
        return null;
      }
      const data = (await res.json()) as RefreshResponse;
      updateAuthToken(data.access);
      return data.access;
    })
    .catch(() => {
      clearTokens();
      return null;
    })
    .finally(() => {
      isRefreshing = false;
      refreshPromise = null;
    });
  return refreshPromise;
}

function shouldAttemptRefresh(url: string) {
  return (
    !url.includes('api/token/') &&
    !url.includes('api/register/') &&
    !url.includes('api/verify-is-prof/')
  );
}

function buildRequest(url: string, init: RequestInit, tk: string | null) {
  const headers = new Headers(init.headers || {});
  if (tk) headers.set('Authorization', `Bearer ${tk}`);
  return fetch(url, { ...init, headers });
}

/**
 * Mirrors the Angular AuthorizationInterceptor:
 * - attaches the bearer token
 * - refreshes the token on a 401 and retries once
 */
export async function apiFetch(
  input: string,
  init: RequestInit = {}
): Promise<Response> {
  const url = input.startsWith('http') ? input : `${environment.API_URL}${input}`;
  let response = await buildRequest(url, init, getAuthToken());
  if (response.status === 401 && shouldAttemptRefresh(url)) {
    const newToken = await refreshAuthToken();
    if (newToken) {
      response = await buildRequest(url, init, newToken);
    }
  }
  return response;
}

export async function apiJson<T>(input: string, init: RequestInit = {}): Promise<T> {
  const res = await apiFetch(input, init);
  if (!res.ok) {
    const error: any = new Error(`Request failed with status ${res.status}`);
    error.status = res.status;
    error.response = res;
    throw error;
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export function jsonHeaders(extra?: Record<string, string>): HeadersInit {
  return { 'Content-Type': 'application/json', ...(extra || {}) };
}
