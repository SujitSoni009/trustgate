"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Shield, FileText, Scale, UserCheck, Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { getApplications } from '@/services/application.service';
import { getDocuments } from '@/services/document.service';
import { getPassports } from '@/services/passport.service';
import { getReviews } from '@/services/review.service';

export default function DashboardPage() {
  const [counts, setCounts] = useState({ apps: 0, docs: 0, passports: 0, reviews: 0 });
  const [loading, setLoading] = useState(true);

  const [passportsList, setPassportsList] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [apps, docs, passports, reviews] = await Promise.all([
          getApplications().catch(() => []),
          getDocuments().catch(() => []),
          getPassports().catch(() => []),
          getReviews().catch(() => [])
        ]);
        setCounts({
          apps: apps?.length || 0,
          docs: docs?.length || 0,
          passports: passports?.length || 0,
          reviews: reviews?.length || 0
        });
        setPassportsList(passports || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Platform Overview</h1>
        <p className="text-tg-textsec">Monitor your AI pipeline health and governance metrics.</p>
      </div>
      
      {/* Metric Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:border-tg-cyan/30 hover:shadow-[0_0_15px_rgba(34,211,238,0.1)] transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-tg-muted uppercase tracking-wider">Active Apps</CardTitle>
            <div className="w-8 h-8 rounded-lg bg-tg-elevated border border-tg-border flex items-center justify-center">
              <Shield className="h-4 w-4 text-tg-cyan" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{loading ? '-' : counts.apps}</div>
            <p className="text-xs text-tg-muted mt-1 flex items-center gap-1">
              <span className="text-tg-success font-medium">System operational</span>
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:border-tg-primary/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-tg-muted uppercase tracking-wider">Documents</CardTitle>
            <div className="w-8 h-8 rounded-lg bg-tg-elevated border border-tg-border flex items-center justify-center">
              <FileText className="h-4 w-4 text-tg-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{loading ? '-' : counts.docs}</div>
            <p className="text-xs text-tg-muted mt-1 flex items-center gap-1">
              <span className="text-tg-primary font-medium">Indexed and ready</span>
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:border-tg-bright/30 hover:shadow-[0_0_15px_rgba(96,165,250,0.1)] transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-tg-muted uppercase tracking-wider">Passports</CardTitle>
            <div className="w-8 h-8 rounded-lg bg-tg-elevated border border-tg-border flex items-center justify-center">
              <Scale className="h-4 w-4 text-tg-bright" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{loading ? '-' : counts.passports}</div>
            <p className="text-xs text-tg-muted mt-1 flex items-center gap-1">
              <span className="text-tg-bright font-medium">Decisions verified</span>
            </p>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden hover:border-tg-warning/30 hover:shadow-[0_0_15px_rgba(245,158,11,0.1)] transition-all">
          {counts.reviews > 0 && (
            <div className="absolute top-0 right-0 w-16 h-16 bg-tg-warning/10 rounded-bl-full flex items-start justify-end pr-2 pt-2 border-b border-l border-tg-warning/20">
              <div className="w-2 h-2 rounded-full bg-tg-warning animate-pulse"></div>
            </div>
          )}
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-tg-muted uppercase tracking-wider">Pending Reviews</CardTitle>
            <div className="w-8 h-8 rounded-lg bg-tg-elevated border border-tg-border flex items-center justify-center">
              <UserCheck className="h-4 w-4 text-tg-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{loading ? '-' : counts.reviews}</div>
            <p className="text-xs text-tg-muted mt-1 flex items-center gap-1">
              {counts.reviews > 0 ? (
                <span className="text-tg-warning font-medium">Action required</span>
              ) : (
                <span className="text-tg-muted font-medium">All caught up</span>
              )}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Chart Area Mock */}
        <Card className="md:col-span-2 flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg text-white">Pipeline Activity</CardTitle>
            <CardDescription className="text-tg-muted">Request volume and policy evaluations over time.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 min-h-[300px] w-full bg-tg-bgsec rounded-xl border border-tg-border flex items-end px-4 py-8 gap-2 relative">
              {/* Fake Chart Bars */}
              {[40, 25, 60, 45, 80, 55, 90, 75, 100, 65, 85, 50, 70, 95].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end gap-1 group">
                  <div className="w-full bg-tg-cyan/20 rounded-t-sm group-hover:bg-tg-cyan/40 transition-colors" style={{ height: `${height * 0.3}%` }}></div>
                  <div className="w-full bg-tg-primary/70 rounded-t-sm group-hover:bg-tg-primary transition-colors relative shadow-[0_0_10px_rgba(59,130,246,0.2)]" style={{ height: `${height}%` }}>
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-tg-card border border-tg-border text-white text-[10px] px-2 py-1 rounded whitespace-nowrap transition-opacity pointer-events-none z-10">
                      {height * 14} reqs
                    </div>
                  </div>
                </div>
              ))}
              {/* Fake Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between py-8 px-4 pointer-events-none opacity-20">
                <div className="w-full h-px bg-tg-border"></div>
                <div className="w-full h-px bg-tg-border"></div>
                <div className="w-full h-px bg-tg-border"></div>
                <div className="w-full h-px bg-tg-border"></div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Recent Activity Mock */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg text-white">Recent Audit Logs</CardTitle>
            <CardDescription className="text-tg-muted">Latest events from the policy engine.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto">
            <div className="space-y-6">
              {passportsList.length === 0 ? (
                <div className="text-center py-4 text-tg-muted text-sm">No recent activity.</div>
              ) : passportsList.slice(0, 5).map((p, i) => (
                <div key={p.id || i} className="flex gap-4 group cursor-pointer hover:bg-tg-bgsec/50 p-2 -mx-2 rounded-lg transition-colors">
                  <div className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-tg-bgsec border shadow-[0_0_10px_rgba(0,0,0,0.5)] ${
                    p.decision === 'APPROVED' ? 'border-tg-success/20 text-tg-success' : 'border-tg-error/20 text-tg-error'
                  }`}>
                    {p.decision === 'APPROVED' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-tg-cyan transition-colors">
                      {p.decision === 'APPROVED' ? 'Decision Approved' : 'Decision Rejected'}
                    </div>
                    <div className="text-xs text-tg-textsec mt-0.5">Assessment: {p.riskAssessmentId}</div>
                    <div className="text-[10px] text-tg-muted flex items-center gap-1 mt-1">
                      <Clock size={10} /> {new Date(p.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
