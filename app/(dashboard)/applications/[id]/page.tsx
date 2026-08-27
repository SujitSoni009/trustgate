
"use client";
import React, { useEffect, useState } from 'react';
import { getApplication } from '@/services/application.service';
import { analyzeRequest } from '@/services/analyze.service';
import { Application, AnalyzeResponse } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ApplicationDetailsPage({ params }: { params: { id: string } }) {
  const appId = parseInt(params.id || "0", 10);
  
  const [app, setApp] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Analysis test state
  const [userReq, setUserReq] = useState('');
  const [aiRes, setAiRes] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResponse | null>(null);

  useEffect(() => {
    if (isNaN(appId)) return;
    getApplication(appId)
      .then(setApp)
      .catch((err) => setError('Failed to load application details.'))
      .finally(() => setLoading(false));
  }, [appId]);

  const handleTestAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    setAnalyzing(true);
    try {
      const result = await analyzeRequest({
        applicationId: appId,
        userRequest: userReq,
        aiResponse: aiRes,
      });
      setAnalysisResult(result);
    } catch (err: any) {
      alert('Analysis failed: ' + err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-tg-muted">Loading application...</div>;
  if (error || !app) return <div className="p-8 text-center text-red-500">{error || 'Application not found'}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{app.name}</h1>
          <p className="text-muted-foreground">{app.description || 'No description provided.'}</p>
        </div>
        <Badge variant={app.active ? 'default' : 'secondary'}>
          {app.active ? 'Active' : 'Inactive'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Test AI Policy Guard</CardTitle>
            <CardDescription>Simulate an AI request to test the guardrails.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTestAnalysis} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">User Prompt</label>
                <Input 
                  placeholder="Enter a test prompt..." 
                  value={userReq}
                  onChange={(e) => setUserReq(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">AI Model Response</label>
                <Input 
                  placeholder="Enter the AI's generated response..." 
                  value={aiRes}
                  onChange={(e) => setAiRes(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={analyzing} className="w-full">
                {analyzing ? 'Analyzing...' : 'Run Analysis'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {analysisResult && (
          <Card>
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
              <CardDescription>Outcome from the Policy Engine</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-tg-bgsec rounded border">
                <span className="font-medium">Final Decision</span>
                <Badge variant={analysisResult.decision === 'APPROVED' ? 'default' : 'destructive'}>
                  {analysisResult.decision}
                </Badge>
              </div>
              <div>
                <span className="text-sm font-medium">Reasoning:</span>
                <p className="text-sm text-tg-muted mt-1">{analysisResult.reason}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <span className="text-xs text-tg-muted uppercase">Risk Score</span>
                  <div className="font-bold text-lg">{analysisResult.overallRiskScore}/100</div>
                </div>
                <div>
                  <span className="text-xs text-tg-muted uppercase">Hallucination</span>
                  <div className="font-bold text-lg">{analysisResult.hallucinationScore}/100</div>
                </div>
                <div>
                  <span className="text-xs text-tg-muted uppercase">Privacy</span>
                  <div className="font-bold text-lg">{analysisResult.privacyScore}/100</div>
                </div>
                <div>
                  <span className="text-xs text-tg-muted uppercase">Bias</span>
                  <div className="font-bold text-lg">{analysisResult.biasScore}/100</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
