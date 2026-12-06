import { apiJson, clearTokens, getAuthToken, getRefreshToken } from './api';
import {
  REFRESH_TOKEN_KEY,
  STATUS_AUTH_OK,
  TOKEN_INSERT_DATE_TIME,
  TOKEN_KEY,
  USER_INFO,
} from './constants';
import { getDaysDelta } from './date';
import type AuthProf from '@/models/AuthProf';
import type Token from '@/models/Token';
import type UserInfo from '@/models/UserInfo';

const hasWindow = () => typeof window !== 'undefined';

export function saveUserInfo(info: UserInfo) {
  if (!hasWindow()) return;
  window.localStorage.setItem(USER_INFO, JSON.stringify(info));
}

export function getCurrentUser(): UserInfo | undefined {
  if (!hasWindow()) return undefined;
  try {
    const info = JSON.parse(window.localStorage.getItem(USER_INFO) || '{}');
    if (Object.keys(info).length <= 0) return undefined;
    return info as UserInfo;
  } catch {
    return undefined;
  }
}

export function updateUserInfo(
  nom: string,
  prenom: string,
  pathPhoto: string | undefined
) {
  const info = getCurrentUser();
  if (!info) return;
  info.nom = nom;
  info.prenom = prenom;
  info.pathPhoto = pathPhoto;
  saveUserInfo(info);
}

export function clearCredentials() {
  clearTokens();
  if (hasWindow()) window.localStorage.removeItem(USER_INFO);
}

export function storeTokens(
  token: string,
  refreshToken: string | undefined = undefined
) {
  if (!hasWindow()) return;
  window.localStorage.setItem(TOKEN_KEY, token);
  if (refreshToken) {
    window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    window.localStorage.setItem(TOKEN_INSERT_DATE_TIME, new Date().toString());
  }
}

export function checkIfTokenIsOld() {
  if (!hasWindow()) return true;
  const lastTkInsert = window.localStorage.getItem(TOKEN_INSERT_DATE_TIME);
  if (!lastTkInsert) return true;
  const days = Math.abs(getDaysDelta(Date.parse(lastTkInsert), new Date()));
  return days > 0;
}

export function userLoggedInAndInGroup(group: string): boolean {
  const isTokenOld = checkIfTokenIsOld();
  if (isTokenOld) {
    clearCredentials();
    return false;
  }
  if (!getAuthToken()) {
    clearCredentials();
    return false;
  }
  const user = getCurrentUser();
  if (!user) {
    clearCredentials();
    return false;
  }
  if (!user.groups) {
    clearCredentials();
    return false;
  }
  if (user.groups.indexOf(group) <= -1) {
    clearCredentials();
    return false;
  }
  return true;
}

async function getUserInfo(accessToken: string) {
  const userInfo = await apiJson<UserInfo>('/api/get-user-info/', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  saveUserInfo(userInfo);
  return true;
}

export async function loginCandidat(email: string, password: string) {
  clearCredentials();
  try {
    const data = await apiJson<Token>('/api/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: email, password }),
    });
    storeTokens(data.access, data.refresh);
    await getUserInfo(data.access);
    return STATUS_AUTH_OK;
  } catch (err: any) {
    if (err?.status === 401) {
      throw "Informations d'identification incorrectes fournies";
    }
    throw 'Vérifiez votre connexion Internet ou réessayez plus tard';
  }
}

export async function loginScolarite(username: string, password: string) {
  clearCredentials();
  try {
    const data = await apiJson<any>('/api/login_scolarite/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    storeTokens(data['access'], data['refresh']);
    saveUserInfo(data as UserInfo);
    return data;
  } catch (err: any) {
    if (err?.status === 401) {
      throw "Informations d'identification incorrectes fournies";
    }
    throw 'Vérifiez votre connexion Internet ou réessayez plus tard';
  }
}

export async function loginProfessor(idToken: string): Promise<boolean> {
  clearCredentials();
  try {
    const authData = await apiJson<AuthProf>('/api/verify-is-prof/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: idToken }),
    });
    storeTokens(authData.access, authData.refresh);
    const userInfo: UserInfo = {
      email: authData.email,
      groups: authData.groups,
      nom: authData.nom,
      prenom: authData.prenom,
      pathPhoto: authData.pathPhoto,
      misc: {
        grade: authData.grade,
        nombreProposer: authData.nombreProposer,
        nombreEncadrer: authData.nombreEncadrer,
      },
    };
    saveUserInfo(userInfo);
    return true;
  } catch {
    throw false;
  }
}

export function logout() {
  clearCredentials();
  if (hasWindow()) {
    window.location.href = '/home/connexion';
  }
}

export { getRefreshToken };
