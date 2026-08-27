import { fetchApi } from '@/lib/api';

export const login = async (data: any) => {
  return fetchApi('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const register = async (data: any) => {
  return fetchApi('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};
