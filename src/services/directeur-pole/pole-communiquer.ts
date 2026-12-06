import { apiJson, jsonHeaders } from '@/lib/api';

export function publierSujet(): Promise<any> {
  return apiJson('/api/publier-sujets/', {
    method: 'PATCH',
    headers: jsonHeaders(),
    body: JSON.stringify({}),
  });
}

export function publierListeAttente(): Promise<any> {
  return apiJson('/api/publier-liste-attente/', {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify({}),
  });
}

export function publierListePrincipale(): Promise<any> {
  return apiJson('/api/publier-liste-principale/', {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify({}),
  });
}
