
"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import { getApplications, createApplication } from '@/services/application.service';
import { Application } from '@/types';

export default function ApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [showCreate, setShowCreate] = useState(false);
  const [newApp, setNewApp] = useState({ name: '', type: 'INTERNAL', description: '', active: true });
  const [creating, setCreating] = useState(false);

  const loadApps = () => {
    setLoading(true);
    getApplications()
      .then(setApps)
      .catch((err) => setError('Failed to load applications. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadApps();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await createApplication(newApp);
      setShowCreate(false);
      setNewApp({ name: '', type: 'INTERNAL', description: '', active: true });
      loadApps();
    } catch (err: any) {
      alert("Failed to create application: " + err.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
        <Button onClick={() => setShowCreate(!showCreate)}>
          <Plus className="mr-2 h-4 w-4" />
          {showCreate ? 'Cancel' : 'New Application'}
        </Button>
      </div>

      {showCreate && (
        <Card className="border-tg-primary">
          <CardHeader>
            <CardTitle>Create New Application</CardTitle>
          </CardHeader>
          <form onSubmit={handleCreate}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input value={newApp.name} onChange={e => setNewApp({...newApp, name: e.target.value})} required placeholder="e.g. Customer Support Bot" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Type</label>
                <Input value={newApp.type} onChange={e => setNewApp({...newApp, type: e.target.value})} required placeholder="e.g. EXTERNAL" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Input value={newApp.description} onChange={e => setNewApp({...newApp, description: e.target.value})} placeholder="Optional description..." />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={creating}>{creating ? 'Creating...' : 'Create Application'}</Button>
            </CardFooter>
          </form>
        </Card>
      )}
      
      <Card>
        <CardHeader>
          <CardTitle>Registered AI Applications</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-tg-muted">Loading...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">{error}</div>
          ) : apps.length === 0 ? (
            <div className="text-center py-12 text-tg-muted border-2 border-dashed rounded-lg">
              <p>No applications found.</p>
              <Button variant="outline" className="mt-4" onClick={() => setShowCreate(true)}>Create your first application</Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apps.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.id}</TableCell>
                    <TableCell>{app.name}</TableCell>
                    <TableCell>{app.type}</TableCell>
                    <TableCell>
                      <Badge variant={app.active ? 'default' : 'secondary'}>
                        {app.active ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/applications/${app.id}`}>
                        <Button variant="ghost" size="sm">View</Button>
                      </Link>
                    </TableCell>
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
