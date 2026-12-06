import { apiJson } from '@/lib/api';

const URL = 'https://countriesnow.space/api/v0.1/countries';

export function getCountries(): Promise<any> {
  return apiJson<any>(URL);
}

export function getCity(): Promise<any> {
  return apiJson<any>(URL);
}
