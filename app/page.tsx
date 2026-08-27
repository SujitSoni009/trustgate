"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Shield, ShieldCheck, Activity, Search, BrainCircuit, Fingerprint, Lock, Zap, ArrowRight, Menu, X, Users, Network } from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-tg-bg text-tg-text font-sans selection:bg-tg-primary/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-tg-card/80 backdrop-blur-md border-b border-tg-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-tg-primary flex items-center justify-center shadow-md shadow-tg-primary/20">
              <Shield size={22} className="text-white" />
            </div>
            <span className="font-bold text-2xl text-tg-text tracking-tight">TrustGate</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-tg-textsec">
            <Link href="#features" className="hover:text-tg-primary transition-colors">Features</Link>
            <Link href="#platform" className="hover:text-tg-primary transition-colors">Platform</Link>
            <Link href="#workflow" className="hover:text-tg-primary transition-colors">How It Works</Link>
            <Link href="#security" className="hover:text-tg-primary transition-colors">Security</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-tg-text hover:text-tg-primary hover:bg-tg-surface font-semibold">Log In</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-tg-primary hover:bg-tg-accent text-white shadow-md shadow-tg-primary/20 transition-all font-semibold rounded-full px-6">Sign Up</Button>
            </Link>
          </div>

          <button className="md:hidden text-tg-text" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-20 bg-tg-card z-40 border-b border-tg-border p-6 flex flex-col gap-6 animate-fade-in-up">
          <Link href="#features" className="text-lg font-medium text-tg-text" onClick={() => setMobileMenuOpen(false)}>Features</Link>
          <Link href="#platform" className="text-lg font-medium text-tg-text" onClick={() => setMobileMenuOpen(false)}>Platform</Link>
          <Link href="#workflow" className="text-lg font-medium text-tg-text" onClick={() => setMobileMenuOpen(false)}>How It Works</Link>
          <Link href="#security" className="text-lg font-medium text-tg-text" onClick={() => setMobileMenuOpen(false)}>Security</Link>
          <hr className="border-tg-border" />
          <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
            <Button variant="outline" className="w-full justify-center border-tg-border text-tg-text">Log In</Button>
          </Link>
          <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full justify-center bg-tg-primary hover:bg-tg-accent text-white">Sign Up</Button>
          </Link>
        </div>
      )}

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-tg-surface via-tg-bg to-tg-bg -z-10"></div>
          
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tg-surface border border-tg-border text-tg-primary text-sm font-semibold mb-8">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-tg-primary"></span>
                  </span>
                  Enterprise AI Governance
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-tg-text mb-6 leading-[1.1]">
                  Secure, Audit & Control <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-tg-primary to-tg-accent">Your AI Pipelines</span>
                </h1>
                
                <p className="text-xl text-tg-textsec mb-10 max-w-xl leading-relaxed">
                  Enterprise-grade guardrails, decision passports, and human oversight for production AI. Build trust with every AI interaction.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/dashboard">
                    <Button className="w-full sm:w-auto h-14 px-8 bg-tg-primary hover:bg-tg-accent text-white text-lg rounded-full shadow-lg shadow-tg-primary/25 transition-all">
                      Go to Dashboard
                    </Button>
                  </Link>
                  <Link href="#platform">
                    <Button variant="outline" className="w-full sm:w-auto h-14 px-8 border-tg-primary text-tg-primary hover:bg-tg-primary/5 text-lg rounded-full transition-all bg-transparent">
                      Explore Platform
                    </Button>
                  </Link>
                </div>
              </div>
              
              {/* Hero Visual */}
              <div className="relative h-[500px] flex items-center justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="absolute inset-0 bg-tg-surface/50 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
                
                {/* Central Shield */}
                <div className="relative z-10 w-32 h-32 rounded-3xl bg-tg-card border-2 border-tg-primary shadow-2xl shadow-tg-primary/20 flex items-center justify-center animate-glow">
                  <Shield size={64} className="text-tg-primary" />
                </div>
                
                {/* Orbital Rings */}
                <div className="absolute w-[300px] h-[300px] border border-tg-border rounded-full -z-0"></div>
                <div className="absolute w-[450px] h-[450px] border border-tg-border rounded-full -z-0 border-dashed opacity-50"></div>
                
                {/* Nodes */}
                <div className="absolute top-[10%] left-[20%] bg-tg-card p-3 rounded-xl border border-tg-border shadow-lg flex items-center gap-2 transform -translate-x-1/2 -translate-y-1/2">
                  <BrainCircuit className="text-tg-terracotta" size={20} />
                  <span className="text-xs font-bold text-tg-text">AI Request</span>
                </div>
                
                <div className="absolute top-[20%] right-[10%] bg-tg-card p-3 rounded-xl border border-tg-border shadow-lg flex items-center gap-2 transform translate-x-1/2 -translate-y-1/2">
                  <Network className="text-tg-secondary" size={20} />
                  <span className="text-xs font-bold text-tg-text">Context Engine</span>
                </div>
                
                <div className="absolute bottom-[20%] right-[5%] bg-tg-card p-3 rounded-xl border border-tg-border shadow-lg flex items-center gap-2 transform translate-x-1/2 translate-y-1/2">
                  <ShieldCheck className="text-tg-primary" size={20} />
                  <span className="text-xs font-bold text-tg-text">Policy Engine</span>
                </div>
                
                <div className="absolute bottom-[5%] left-[20%] bg-tg-card p-3 rounded-xl border border-tg-border shadow-lg flex items-center gap-2 transform -translate-x-1/2 translate-y-1/2">
                  <Fingerprint className="text-tg-highlight" size={20} />
                  <span className="text-xs font-bold text-tg-text">Passport</span>
                </div>
                
                <div className="absolute top-[50%] left-[5%] bg-tg-card p-3 rounded-xl border border-tg-border shadow-lg flex items-center gap-2 transform -translate-x-1/2 -translate-y-1/2">
                  <Activity className="text-tg-accent" size={20} />
                  <span className="text-xs font-bold text-tg-text">Audit Log</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-tg-card border-y border-tg-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-tg-text mb-4">Complete Governance Architecture</h2>
              <p className="text-lg text-tg-textsec">TrustGate integrates seamlessly into your AI application stack, providing observability, control, and non-repudiation for every generative request.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="group bg-tg-bg rounded-2xl p-8 border border-tg-border hover:border-tg-secondary hover:shadow-xl hover:shadow-tg-secondary/10 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-tg-secondary/10 flex items-center justify-center text-tg-secondary mb-6 group-hover:scale-110 transition-transform">
                  <Network size={24} />
                </div>
                <h3 className="text-xl font-bold text-tg-text mb-3">Context Engine</h3>
                <p className="text-tg-textsec mb-6 text-sm leading-relaxed">Aggregates enterprise data and identity context before requests reach the model to enforce accurate grounding.</p>
                <div className="flex items-center text-tg-secondary font-semibold text-sm cursor-pointer">
                  Learn more <ArrowRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
              
              {/* Feature 2 */}
              <div className="group bg-tg-bg rounded-2xl p-8 border border-tg-border hover:border-tg-primary hover:shadow-xl hover:shadow-tg-primary/10 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-tg-primary/10 flex items-center justify-center text-tg-primary mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-bold text-tg-text mb-3">Policy Engine</h3>
                <p className="text-tg-textsec mb-6 text-sm leading-relaxed">Real-time guardrails evaluate AI inputs and outputs against corporate policy, detecting PII, toxicity, and bias.</p>
                <div className="flex items-center text-tg-primary font-semibold text-sm cursor-pointer">
                  Learn more <ArrowRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
              
              {/* Feature 3 */}
              <div className="group bg-tg-bg rounded-2xl p-8 border border-tg-border hover:border-tg-highlight hover:shadow-xl hover:shadow-tg-highlight/10 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-tg-highlight/10 flex items-center justify-center text-tg-highlight mb-6 group-hover:scale-110 transition-transform">
                  <Fingerprint size={24} />
                </div>
                <h3 className="text-xl font-bold text-tg-text mb-3">Decision Passports</h3>
                <p className="text-tg-textsec mb-6 text-sm leading-relaxed">Cryptographically signed records attached to every AI decision, providing irrefutable proof of policy compliance.</p>
                <div className="flex items-center text-tg-highlight font-semibold text-sm cursor-pointer">
                  Learn more <ArrowRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
              
              {/* Feature 4 */}
              <div className="group bg-tg-bg rounded-2xl p-8 border border-tg-border hover:border-tg-terracotta hover:shadow-xl hover:shadow-tg-terracotta/10 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-tg-terracotta/10 flex items-center justify-center text-tg-terracotta mb-6 group-hover:scale-110 transition-transform">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold text-tg-text mb-3">Human-in-the-Loop</h3>
                <p className="text-tg-textsec mb-6 text-sm leading-relaxed">Automatically route high-risk or uncertain AI responses to human reviewers before they reach the end user.</p>
                <div className="flex items-center text-tg-terracotta font-semibold text-sm cursor-pointer">
                  Learn more <ArrowRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section id="workflow" className="py-24 bg-tg-bg">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-tg-text mb-4">How TrustGate Works</h2>
              <p className="text-lg text-tg-textsec">A seamless, invisible layer of security between your application and your AI models.</p>
            </div>
            
            <div className="relative">
              {/* Desktop Connecting Line */}
              <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-0.5 bg-tg-border z-0"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
                {[
                  { step: "01", title: "AI Request", icon: <BrainCircuit />, color: "text-tg-text" },
                  { step: "02", title: "Context Retrieval", icon: <Network />, color: "text-tg-secondary" },
                  { step: "03", title: "Policy Evaluation", icon: <ShieldCheck />, color: "text-tg-primary" },
                  { step: "04", title: "Risk Decision", icon: <Zap />, color: "text-tg-warning" },
                  { step: "05", title: "Decision Passport", icon: <Fingerprint />, color: "text-tg-highlight" },
                  { step: "06", title: "Audit & Monitor", icon: <Activity />, color: "text-tg-accent" }
                ].map((item, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                    <div className="w-24 h-24 rounded-2xl bg-tg-card border border-tg-border flex flex-col items-center justify-center mb-4 shadow-sm group-hover:border-tg-primary transition-colors">
                      <span className="text-xs font-bold text-tg-muted mb-1">{item.step}</span>
                      <div className={item.color}>{item.icon}</div>
                    </div>
                    <h4 className="font-bold text-tg-text text-sm">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Security / Proof Section */}
        <section id="security" className="py-24 bg-tg-primary overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="flex-1">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">AI Security<br />You Can Prove</h2>
                <p className="text-white/80 text-lg mb-8 max-w-lg leading-relaxed">
                  TrustGate provides a single pane of glass for all generative AI operations. Ensure compliance, trace every decision, and prove accountability to regulators and auditors.
                </p>
                
                <div className="space-y-5">
                  {[
                    "Policy Enforcement in Real-time",
                    "Contextual Risk Detection",
                    "Cryptographic Decision Traceability",
                    "Immutable Audit Logs"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white/10 p-4 rounded-xl border border-white/20 backdrop-blur-sm">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-tg-primary shrink-0 shadow-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <span className="text-white font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Dashboard Preview */}
              <div className="flex-1 w-full lg:w-auto">
                <div className="w-full max-w-2xl mx-auto bg-tg-bg rounded-2xl shadow-2xl overflow-hidden border border-tg-border/50 transform rotate-y-[-5deg] rotate-x-[5deg] scale-100 lg:scale-105 transition-transform hover:rotate-0 hover:scale-100 duration-500">
                  {/* Header */}
                  <div className="h-12 border-b border-tg-border flex items-center px-4 gap-4 bg-tg-card">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-tg-error"></div>
                      <div className="w-3 h-3 rounded-full bg-tg-warning"></div>
                      <div className="w-3 h-3 rounded-full bg-tg-success"></div>
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="px-4 py-1.5 rounded-md bg-tg-surface text-xs text-tg-textsec font-mono border border-tg-border flex items-center gap-2">
                        <Lock size={12} /> app.trustgate.ai/dashboard
                      </div>
                    </div>
                  </div>
                  
                  {/* Body */}
                  <div className="flex h-[400px]">
                    {/* Sidebar */}
                    <div className="w-48 hidden sm:flex flex-col border-r border-tg-border bg-tg-card p-4 gap-2">
                      <div className="flex items-center gap-2 mb-6 px-2">
                        <Shield size={16} className="text-tg-primary" />
                        <span className="font-bold text-sm text-tg-text">TrustGate</span>
                      </div>
                      <div className="h-8 w-full bg-tg-surface border border-tg-border rounded-md flex items-center px-3 gap-2">
                        <LayoutDashboard size={14} className="text-tg-primary" />
                        <div className="h-2 w-16 bg-tg-primary rounded-full"></div>
                      </div>
                      <div className="h-8 w-full bg-transparent rounded-md flex items-center px-3 gap-2 opacity-60">
                        <Activity size={14} className="text-tg-textsec" />
                        <div className="h-2 w-20 bg-tg-muted rounded-full"></div>
                      </div>
                      <div className="h-8 w-full bg-transparent rounded-md flex items-center px-3 gap-2 opacity-60">
                        <ShieldCheck size={14} className="text-tg-textsec" />
                        <div className="h-2 w-16 bg-tg-muted rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 p-6 bg-tg-bg overflow-hidden flex flex-col gap-6">
                      <div className="flex justify-between items-center">
                        <div className="h-6 w-32 bg-tg-text rounded-md opacity-20"></div>
                        <div className="h-8 px-3 bg-tg-success/10 border border-tg-success/30 rounded-full flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-tg-success"></div>
                          <span className="text-xs font-bold text-tg-success">System Healthy</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-tg-card border border-tg-border rounded-xl p-4 shadow-sm">
                          <div className="h-3 w-20 bg-tg-muted rounded-full mb-3 opacity-50"></div>
                          <div className="text-2xl font-bold text-tg-text">1,248</div>
                        </div>
                        <div className="bg-tg-card border border-tg-border rounded-xl p-4 shadow-sm">
                          <div className="h-3 w-24 bg-tg-muted rounded-full mb-3 opacity-50"></div>
                          <div className="text-2xl font-bold text-tg-warning">12</div>
                        </div>
                      </div>
                      
                      <div className="flex-1 bg-tg-card border border-tg-border rounded-xl p-4 shadow-sm flex flex-col">
                        <div className="h-3 w-32 bg-tg-muted rounded-full mb-4 opacity-50"></div>
                        <div className="flex-1 flex items-end gap-2 pb-2">
                          {[40, 60, 30, 80, 50, 90, 70, 40, 100, 60, 45, 75].map((h, i) => (
                            <div key={i} className="flex-1 bg-tg-primary/20 hover:bg-tg-primary transition-colors rounded-t-sm" style={{ height: `${h}%` }}></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-tg-card border-t border-tg-border pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl text-tg-text mb-4">
                <div className="h-8 w-8 rounded-lg bg-tg-primary flex items-center justify-center shadow-sm">
                  <Shield size={18} className="text-white" />
                </div>
                <span>TrustGate</span>
              </div>
              <p className="text-tg-textsec max-w-sm mb-6 text-sm leading-relaxed">
                Enterprise-grade guardrails, decision passports, and human-in-the-loop review for modern generative AI applications.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-tg-text mb-4 text-sm uppercase tracking-wider">Platform</h4>
              <ul className="space-y-3 text-sm text-tg-textsec">
                <li><Link href="#" className="hover:text-tg-primary transition-colors">Context Engine</Link></li>
                <li><Link href="#" className="hover:text-tg-primary transition-colors">Policy Engine</Link></li>
                <li><Link href="#" className="hover:text-tg-primary transition-colors">Decision Passports</Link></li>
                <li><Link href="#" className="hover:text-tg-primary transition-colors">Audit Logs</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-tg-text mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-3 text-sm text-tg-textsec">
                <li><Link href="#" className="hover:text-tg-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-tg-primary transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-tg-primary transition-colors">Security</Link></li>
                <li><Link href="#" className="hover:text-tg-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-tg-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-tg-muted">
            <div>&copy; 2026 TrustGate. All rights reserved.</div>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-tg-text transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-tg-text transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
