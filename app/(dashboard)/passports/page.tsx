
"use client";
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getPassports } from '@/services/passport.service';
import { DecisionPassport } from '@/types';
import { Badge } from '@/components/ui/badge';

export default function PassportsPage() {
  const [passports, setPassports] = useState<DecisionPassport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getPassports()
      .then(setPassports)
      .catch((err) => setError('Failed to load passports.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Decision Passports</h1>
        <p className="text-muted-foreground mt-2">Immutable audit logs and justification for AI decisions.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Passport Ledger</CardTitle>
          <CardDescription>Review cryptographically linked decision passports.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-tg-muted">Loading...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">{error}</div>
          ) : passports.length === 0 ? (
            <div className="text-center py-12 text-tg-muted border-2 border-dashed rounded-lg">
              <p>No decision passports generated yet.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Assessment ID</TableHead>
                  <TableHead>Decision</TableHead>
                  <TableHead>Created At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {passports.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.id}</TableCell>
                    <TableCell>{p.riskAssessmentId}</TableCell>
                    <TableCell>
                      <Badge variant={p.decision === 'APPROVED' ? 'default' : 'destructive'}>
                        {p.decision}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(p.createdAt).toLocaleString()}</TableCell>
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
