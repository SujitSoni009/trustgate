import { fetchApi } from '@/lib/api';
import { AnalyzeRequest, AnalyzeResponse } from '@/types';

export const analyzeRequest = (data: AnalyzeRequest) => fetchApi('/analyze', { method: 'POST', body: JSON.stringify(data) }) as Promise<AnalyzeResponse>;
