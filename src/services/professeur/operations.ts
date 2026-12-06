import { apiJson, jsonHeaders } from '@/lib/api';
import type { Inscription } from '@/models/Inscription';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';

export function getFormationDoctorales(): Promise<any> {
  return apiJson('/api/formation-doctorale/');
}

export function getProfesseurs(): Promise<any> {
  return apiJson('/api/get-professeurs/');
}

export function getSujets(): Promise<any> {
  return apiJson('/api/sujets/');
}

export function getSujet(id: number): Promise<Sujet> {
  return apiJson<Sujet>(`/api/sujets/${id}/`);
}

export function addSujet(sujet: object): Promise<any> {
  return apiJson('/api/sujets/', {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify(sujet),
  });
}

export function deleteSujet(sujet: Sujet): Promise<any> {
  return apiJson(`/api/sujets/${sujet.id}/`, {
    method: 'DELETE',
  });
}

export function updateSujet(sujet: object, id: number): Promise<any> {
  return apiJson(`/api/sujets/${id}/`, {
    method: 'PUT',
    headers: jsonHeaders(),
    body: JSON.stringify(sujet),
  });
}

export function getCommissions(): Promise<any> {
  return apiJson('/api/participant/');
}

export function getResultats(
  offset: number | undefined = undefined
): Promise<any> {
  let url = '/api/examiner/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson(url);
}

export function getMesInscrits(
  offset: number | undefined = undefined
): Promise<Result<Inscription>> {
  let url = '/api/inscrits/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Inscription>>(url);
}
