
"use client";
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Search } from 'lucide-react';
import { getDocuments, createDocument, addDocumentChunk, indexDocument } from '@/services/document.service';
import { Document } from '@/types';

export default function DocumentsPage() {
  const [docs, setDocs] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [showCreate, setShowCreate] = useState(false);
  const [newDoc, setNewDoc] = useState({ name: '', documentType: 'PDF', description: '', source: '', content: '' });
  const [creating, setCreating] = useState(false);

  const loadDocs = () => {
    setLoading(true);
    getDocuments()
      .then(setDocs)
      .catch((err) => setError('Failed to load documents.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadDocs();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      // 1. Create document metadata
      const doc = await createDocument({
        name: newDoc.name,
        documentType: newDoc.documentType,
        description: newDoc.description,
        source: newDoc.source
      });
      
      // 2. Add document chunks (mocking splitting for now by just sending as 1 chunk)
      await addDocumentChunk(doc.id, 0, newDoc.content);
      
      // 3. Trigger indexing for RAG
      await indexDocument(doc.id);
      
      setShowCreate(false);
      setNewDoc({ name: '', documentType: 'PDF', description: '', source: '', content: '' });
      loadDocs();
    } catch (err: any) {
      alert("Failed to upload document: " + err.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Context Documents</h1>
        <Button onClick={() => setShowCreate(!showCreate)}>
          <Plus className="mr-2 h-4 w-4" />
          {showCreate ? 'Cancel' : 'Upload Document'}
        </Button>
      </div>
      
      {showCreate && (
        <Card className="border-tg-primary">
          <CardHeader>
            <CardTitle>Upload New Document</CardTitle>
            <CardDescription>Document content will be automatically chunked and vectorized.</CardDescription>
          </CardHeader>
          <form onSubmit={handleCreate}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Document Name</label>
                <Input value={newDoc.name} onChange={e => setNewDoc({...newDoc, name: e.target.value})} required placeholder="e.g. Employee Handbook 2026" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Type / Source</label>
                <div className="grid grid-cols-2 gap-4">
                  <Input value={newDoc.documentType} onChange={e => setNewDoc({...newDoc, documentType: e.target.value})} required placeholder="e.g. PDF" />
                  <Input value={newDoc.source} onChange={e => setNewDoc({...newDoc, source: e.target.value})} placeholder="e.g. Intranet" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Input value={newDoc.description} onChange={e => setNewDoc({...newDoc, description: e.target.value})} placeholder="Optional description..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Raw Content</label>
                <textarea 
                  className="flex min-h-[120px] w-full rounded-md border border-tg-border bg-tg-bg px-3 py-2 text-sm text-tg-text shadow-sm placeholder:text-tg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-tg-cyan disabled:cursor-not-allowed disabled:opacity-50"
                  value={newDoc.content} 
                  onChange={e => setNewDoc({...newDoc, content: e.target.value})} 
                  required 
                  placeholder="Paste document text here to chunk and index..."
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={creating}>{creating ? 'Uploading & Indexing...' : 'Upload Document'}</Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>RAG Knowledge Base</CardTitle>
          <CardDescription>Manage documents used for context grounding and semantic search.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-tg-muted">Loading...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">{error}</div>
          ) : docs.length === 0 ? (
            <div className="text-center py-12 text-tg-muted border-2 border-dashed rounded-lg">
              <p>No documents uploaded yet.</p>
              <Button variant="outline" className="mt-4" onClick={() => setShowCreate(true)}>Upload a document</Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Source</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {docs.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.id}</TableCell>
                    <TableCell>{doc.name}</TableCell>
                    <TableCell><Badge variant="outline">{doc.documentType}</Badge></TableCell>
                    <TableCell>{doc.source}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
