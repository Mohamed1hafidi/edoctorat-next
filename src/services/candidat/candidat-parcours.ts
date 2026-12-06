import { apiJson, jsonHeaders } from '@/lib/api';
import type { Diplome } from '@/models/Diplome';
import type Result from '@/models/Result';

function bodyInit(data: any, method: string): RequestInit {
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    return { method, body: data };
  }
  return { method, headers: jsonHeaders(), body: JSON.stringify(data) };
}

export function getInfoDiplomes(): Promise<Result<Diplome>> {
  return apiJson<Result<Diplome>>('/api/candidat-parcours/');
}

export function getDiplomes(
  type: string | undefined = undefined
): Promise<Result<Diplome> | Diplome | undefined> {
  return apiJson<Result<Diplome>>('/api/candidat-parcours/').then((data) => {
    if (type) {
      let res: Diplome | undefined = undefined;
      data.results.every((entry) => {
        if (entry.type === type) {
          res = entry;
        }
        return entry.type !== type;
      });
      return res;
    }
    return data;
  });
}

export function addDiplome(diplome: any): Promise<Result<Diplome>> {
  return apiJson<Result<Diplome>>(
    '/api/candidat-parcours/',
    bodyInit(diplome, 'POST')
  );
}

export function updateDiplome(
  diplome: any,
  diplomeId: number
): Promise<Diplome> {
  return apiJson<Diplome>(
    `/api/candidat-parcours/${diplomeId}/`,
    bodyInit(diplome, 'PATCH')
  );
}

export function deleteDiplome(diplomeId: number): Promise<Diplome> {
  return apiJson<Diplome>(`/api/candidat-parcours/${diplomeId}/`, {
    method: 'DELETE',
  });
}
