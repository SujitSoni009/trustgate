import { fetchApi } from '@/lib/api';
import { Application } from '@/types';

export const getApplications = () => fetchApi('/applications') as Promise<Application[]>;
export const getApplication = (id: number) => fetchApi(`/applications/${id}`) as Promise<Application>;
export const createApplication = (data: Partial<Application>) => fetchApi('/applications', { method: 'POST', body: JSON.stringify(data) });
export const updateApplication = (id: number, data: Partial<Application>) => fetchApi(`/applications/${id}`, { method: 'PUT', body: JSON.stringify(data) });
