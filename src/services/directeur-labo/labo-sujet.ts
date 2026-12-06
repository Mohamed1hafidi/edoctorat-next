import { apiJson, jsonHeaders } from '@/lib/api';
import type { Examiner } from '@/models/Examiner';
import type { FormationDoctorale } from '@/models/FormationDoctorale';
import type { Professeur } from '@/models/Professeur';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';

export function getSubjects(
  offset: number | undefined = undefined
): Promise<Result<Sujet>> {
  let url = '/api/sujetslabo/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Sujet>>(url);
}

export function getFormationsDoctorales(): Promise<Result<FormationDoctorale>> {
  return apiJson<Result<FormationDoctorale>>('/api/formation-doctorale/');
}

export function getProfesseurs(): Promise<Result<Professeur>> {
  return apiJson<Result<Professeur>>('/api/get-professeurs/');
}

export function addSujet(sujet: object): Promise<any> {
  const isFormData =
    typeof FormData !== 'undefined' && sujet instanceof FormData;
  return apiJson('/api/sujetslabo/', {
    method: 'POST',
    headers: isFormData ? undefined : jsonHeaders(),
    body: isFormData ? (sujet as FormData) : JSON.stringify(sujet),
  });
}

export function deleteSujet(id: number): Promise<any> {
  return apiJson(`/api/sujetslabo/${id}/`, {
    method: 'DELETE',
  });
}

export function updateSujet(sujet: object, id: number): Promise<any> {
  return apiJson(`/api/sujetslabo/${id}/`, {
    method: 'PUT',
    headers: jsonHeaders(),
    body: JSON.stringify(sujet),
  });
}

export function fetchResultats(
  offset: number | undefined = undefined
): Promise<Result<Examiner>> {
  let url = '/api/examiner/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Examiner>>(url);
}
