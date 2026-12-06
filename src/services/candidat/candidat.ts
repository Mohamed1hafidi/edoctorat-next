import { apiJson, jsonHeaders } from '@/lib/api';
import type { Candidat } from '@/models/Candidat';
import type Config from '@/models/Config';
import { MentionEnum } from '@/enums/MentionEnum';
import { BacOption } from '@/enums/BacOption';
import { DutOption } from '@/enums/DutOption';
import { CIOption } from '@/enums/CIOption';
import { DiplomeType } from '@/enums/DiplomeType';
import { DeugOption } from '@/enums/DeugOption';
import { DeustOption } from '@/enums/DeustOption';

export type Option = { name: string; value: string };

function toOptions(enumObject: Record<string, string>): Option[] {
  return Object.keys(enumObject).map((name) => ({
    name,
    value: enumObject[name],
  }));
}

function bodyInit(data: any, method: string): RequestInit {
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    return { method, body: data };
  }
  return { method, headers: jsonHeaders(), body: JSON.stringify(data) };
}

export function getCandidatInfo(): Promise<Candidat> {
  return apiJson<Candidat>('/api/candidat-info/');
}

export function getCandidatProfile(id: number): Promise<Candidat> {
  return apiJson<Candidat>(`/api/get-candidat-profile/${id}`);
}

export function updateCandidatInfo(candidat: any): Promise<Candidat> {
  return apiJson<Candidat>('/api/candidat-info/', bodyInit(candidat, 'PUT'));
}

export function getConfigInfo(): Promise<Config> {
  return apiJson<Config>('/api/get-base-config/');
}

export const mentions: Option[] = toOptions(
  MentionEnum as unknown as Record<string, string>
);

export const TypeBac: Option[] = toOptions(
  BacOption as unknown as Record<string, string>
);

export const TypeDut: Option[] = toOptions(
  DutOption as unknown as Record<string, string>
);

export const TypesCI: Option[] = toOptions(
  CIOption as unknown as Record<string, string>
);

export const TypesDiplomes: Option[] = toOptions(
  DiplomeType as unknown as Record<string, string>
);

export const DeugTypes: Option[] = toOptions(
  DeugOption as unknown as Record<string, string>
);

export const DeustTypes: Option[] = toOptions(
  DeustOption as unknown as Record<string, string>
);
