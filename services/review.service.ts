import { fetchApi } from '@/lib/api';
import { HumanReview } from '@/types';

export const getReviews = () => fetchApi('/human-reviews') as Promise<HumanReview[]>;
export const approveReview = (id: number) => fetchApi(`/human-reviews/${id}/approve`, { method: 'POST' }) as Promise<HumanReview>;
export const rejectReview = (id: number) => fetchApi(`/human-reviews/${id}/reject`, { method: 'POST' }) as Promise<HumanReview>;
