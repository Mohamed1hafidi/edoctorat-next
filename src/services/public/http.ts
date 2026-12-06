import { apiJson } from '@/lib/api';
import type Result from '@/models/Result';
import type { FormationDoctorale } from '@/models/FormationDoctorale';
import type { Laboratoire } from '@/models/Laboratoire';
import type { Calendrier } from '@/models/Calendrier';

export function getForms(): Promise<Result<FormationDoctorale>> {
  return apiJson<Result<FormationDoctorale>>('/api/formation-doctorale/');
}

export function getLabos(): Promise<Result<Laboratoire>> {
  return apiJson<Result<Laboratoire>>('/api/get_labo_candidat/');
}

export function getCalendrierDoctorant(): Promise<Calendrier> {
  return apiJson<Calendrier>('/calendrierDoctorant/');
}

export function getCalendrierProfesseur(): Promise<Calendrier> {
  return apiJson<Calendrier>('/calendrierProfesseur/');
}
