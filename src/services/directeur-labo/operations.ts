import { apiJson, jsonHeaders } from '@/lib/api';
import type { Commission } from '@/models/Commission';
import type { Examiner } from '@/models/Examiner';
import type { Professeur } from '@/models/Professeur';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';

export function getSujetsLabo(
  offset: number | undefined = undefined
): Promise<Result<Sujet>> {
  let url = '/api/sujetslabo/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Sujet>>(url);
}

export function addCommission(comm: object): Promise<any> {
  return apiJson('/api/commission/', {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify(comm),
  });
}

export function updateSujet(comm: object, id: number): Promise<any> {
  return apiJson(`/api/commission/${id}/`, {
    method: 'PUT',
    headers: jsonHeaders(),
    body: JSON.stringify(comm),
  });
}

export function getCommissions(
  offset: number | undefined = undefined
): Promise<Result<Commission>> {
  let url = '/api/commission/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Commission>>(url);
}

export function getProfesseurs(
  offset: number | undefined = undefined
): Promise<Result<Professeur>> {
  let url = '/api/labo_professeur/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Professeur>>(url);
}

export function deleteCommission(c: Commission): Promise<any> {
  return apiJson(`/api/commission/${c.id}/`, {
    method: 'DELETE',
  });
}

export function getCandidats(
  offset: number | undefined = undefined
): Promise<Result<Examiner>> {
  let url = '/api/labo_candidat/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Examiner>>(url);
}

export function getCandidatsSujet(id: number): Promise<any> {
  return apiJson(`/api/get-sujet-candidat/${id}/`);
}

export function validerCandidat(id: number, item: any): Promise<any> {
  return apiJson(`/api/labo_valider_examiner/${id}/`, {
    method: 'PUT',
    headers: jsonHeaders(),
    body: JSON.stringify(item),
  });
}

export function envoyerNotification(id: number): Promise<any> {
  return apiJson(`/api/convoque-candidat/${id}/`, {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify({}),
  });
}
