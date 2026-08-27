
"use client";
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getReviews, approveReview, rejectReview } from '@/services/review.service';
import { HumanReview } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<HumanReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const loadReviews = () => {
    setLoading(true);
    getReviews()
      .then(setReviews)
      .catch((err) => setError('Failed to load pending reviews.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleAction = async (id: number, action: 'approve' | 'reject') => {
    setActionLoading(id);
    try {
      if (action === 'approve') await approveReview(id);
      else await rejectReview(id);
      loadReviews();
    } catch (err: any) {
      alert("Failed to perform action: " + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Human Reviews</h1>
        <p className="text-muted-foreground mt-2">Manage flagged AI interactions requiring manual oversight.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Pending Reviews</CardTitle>
          <CardDescription>AI responses held by the Policy Engine.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-tg-muted">Loading...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">{error}</div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12 text-tg-muted border-2 border-dashed rounded-lg">
              <p>Queue is empty. No manual reviews required.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Assessment ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Reviewer</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reviews.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.id}</TableCell>
                    <TableCell>{r.riskAssessmentId}</TableCell>
                    <TableCell>
                      <Badge variant={r.status === 'PENDING' ? 'secondary' : 'default'}>
                        {r.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{r.reviewerId || 'Unassigned'}</TableCell>
                    <TableCell className="text-right space-x-2">
                      {r.status === 'PENDING' && (
                        <>
                          <Button 
                            variant="default" 
                            size="sm" 
                            disabled={actionLoading === r.id}
                            onClick={() => handleAction(r.id, 'approve')}
                          >
                            Approve
                          </Button>
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            disabled={actionLoading === r.id}
                            onClick={() => handleAction(r.id, 'reject')}
                          >
                            Reject
                          </Button>
                        </>
                      )}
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
