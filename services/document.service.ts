import { fetchApi } from '@/lib/api';
import { Document, DocumentChunk } from '@/types';

export const getDocuments = () => fetchApi('/documents') as Promise<Document[]>;

export const createDocument = (data: Partial<Document>) => 
  fetchApi('/documents', { method: 'POST', body: JSON.stringify(data) }) as Promise<Document>;

export const addDocumentChunk = (documentId: number, chunkIndex: number, content: string) =>
  fetchApi(`/documents/${documentId}/chunks?chunkIndex=${chunkIndex}`, {
    method: 'POST',
    body: content, // The backend expects a raw string body here, not JSON. But let's check fetchApi handling.
    headers: { 'Content-Type': 'text/plain' }
  }) as Promise<DocumentChunk>;

export const indexDocument = (documentId: number) =>
  fetchApi(`/evidence/index/${documentId}`, { method: 'POST' }) as Promise<string>;

export const searchEvidence = (query: string, topK: number = 5) =>
  fetchApi(`/evidence/search?query=${encodeURIComponent(query)}&topK=${topK}`) as Promise<string[]>;
