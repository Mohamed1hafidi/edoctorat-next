export const environment = {
  production: process.env.NODE_ENV === 'production',
  API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://127.0.0.1',
};
