import { apiJson } from '@/lib/api';
import type { Commission } from '@/models/Commission';
import type { Examiner } from '@/models/Examiner';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';

export function getFormationDoctorales(): Promise<any> {
  return apiJson('/api/formation-doctorale/');
}

export function getProfesseurs(): Promise<any> {
  return apiJson('/api/get-professeurs/');
}

export function getSujets(
  offset: number | undefined = undefined
): Promise<Result<Sujet>> {
  let url = '/api/get-ced-sujets/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Sujet>>(url);
}

export function getCandidats(
  offset: number | undefined = undefined
): Promise<Result<Examiner>> {
  let url = '/api/get-ced-candidats/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Examiner>>(url);
}

export function getCommissions(): Promise<Result<Commission>> {
  return apiJson<Result<Commission>>('/api/get-ced-commissions/');
}

export function getResultats(
  offset: number | undefined = undefined
): Promise<Result<Examiner>> {
  let url = '/api/get-ced-resultats/';
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return apiJson<Result<Examiner>>(url);
}
