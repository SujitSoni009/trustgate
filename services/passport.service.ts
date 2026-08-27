import { fetchApi } from '@/lib/api';
import { DecisionPassport } from '@/types';

export const getPassports = () => fetchApi('/decision-passports') as Promise<DecisionPassport[]>;
export const getPassport = (id: number) => fetchApi(`/decision-passports/${id}`) as Promise<DecisionPassport>;
