import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { AnimatedCounter, PageTransition, SeverityBadge, StatusBadge } from '../components/AuroraUI';
import { SmartCityHeroVisual } from '../components/SmartCityHeroVisual';
import { CivicMap } from '../components/CivicMap';
import { useCivic } from '../context/CivicContext';

export const LandingPage: React.FC = () => {
  const { issues } = useCivic();

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative pt-10 pb-20 lg:pt-16 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-[#13C6B0]/35 text-xs font-mono uppercase tracking-wider text-[#13C6B0]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                CIVIORA AI — Aurora Intelligence
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
                Your City. Your Voice.
                <span className="block mt-2 aurora-gradient-text">
                  Intelligent Action. Real Impact.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
                Transform everyday civic problems into accountable action with AI-powered reporting,
                intelligent prioritisation, geospatial insights and transparent resolution.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/report"
                  className="aurora-btn-primary px-6 py-3.5 rounded-2xl text-sm sm:text-base flex items-center gap-2"
                >
                  Report a Problem
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#civic-impact-map"
                  className="px-6 py-3.5 rounded-2xl glass-panel text-sm sm:text-base font-semibold flex items-center gap-2 hover:border-[#39BDF8]/60 transition-colors"
                >
                  <Compass className="w-4 h-4 text-[#39BDF8]" />
                  Explore Civic Impact
                </a>
              </div>

              {/* Hero Stats */}
              <div className="pt-4">
                <p className="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  Demonstration Telemetry Overview
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Active Civic Issues', value: 1284, suffix: '', color: '#39BDF8' },
                    { label: 'Verified Resolutions', value: 9420, suffix: '+', color: '#64D99A' },
                    { label: 'Avg Response Time', value: 14, suffix: 'h', color: '#7957FF' },
                    { label: 'Communities Impacted', value: 48, suffix: '', color: '#13C6B0' },
                  ].map((stat) => (
                    <div key={stat.label} className="glass-panel rounded-2xl p-3.5">
                      <div className="font-display text-2xl font-bold" style={{ color: stat.color }}>
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmartCityHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 1. HOW CIVIORA WORKS */}
      <section className="py-16 border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#13C6B0]">Workflow</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">How CIVIORA Works</h2>
            <p className="text-[var(--text-secondary)] mt-3">
              From citizen report to verified municipal resolution in four transparent stages.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: '01', title: 'Guided Report', desc: 'Capture location, category, and photo evidence in seconds.', color: '#13C6B0' },
              { step: '02', title: 'AI Triage', desc: 'Automatic severity scoring, duplicate check, and department routing.', color: '#7957FF' },
              { step: '03', title: 'Field Dispatch', desc: 'Municipal crews receive mobile tasks with SLA countdowns.', color: '#39BDF8' },
              { step: '04', title: 'Citizen Verification', desc: 'Issues close only after transparent proof and verification.', color: '#64D99A' },
            ].map((item) => (
              <motion.div
                key={item.step}
                whileHover={{ y: -4 }}
                className="glass-panel rounded-2xl p-6 relative overflow-hidden"
              >
                <span className="font-mono text-3xl font-bold opacity-20" style={{ color: item.color }}>
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold mt-3">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. AI INTELLIGENCE ENGINE */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-10 items-center border-[#7957FF]/30">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7957FF]/15 text-[#7957FF] text-xs font-mono">
                <Brain className="w-4 h-4" />
                AI INTELLIGENCE ENGINE
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Intelligent Prioritisation, Not Just a Ticket Box
              </h2>
              <p className="text-[var(--text-secondary)]">
                Our classification engine analyses issue descriptions, detects nearby duplicates,
                estimates severity, and routes each report to the right municipal department.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  { icon: Zap, title: 'Severity Scoring', desc: '0–100 urgency index' },
                  { icon: Layers, title: 'Duplicate Detection', desc: 'Clusters nearby reports' },
                ].map((f) => (
                  <div key={f.title} className="flex items-start gap-3 p-3.5 rounded-2xl bg-[var(--bg-primary)]/60">
                    <f.icon className="w-5 h-5 text-[#7957FF] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">{f.title}</div>
                      <div className="text-xs text-[var(--text-muted)]">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#10152B] text-white border border-white/10 font-mono text-xs space-y-2">
                <div className="flex justify-between text-[#13C6B0]">
                  <span>CLASSIFIER OUTPUT (DEMO)</span>
                  <span>96% CONFIDENCE</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[94%] bg-gradient-to-r from-[#FF756E] to-[#FFB547]" />
                </div>
                <div className="flex justify-between text-slate-300 pt-1">
                  <span>Category: Roads & Potholes</span>
                  <span>Severity: 94/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE CIVIC ISSUES */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#39BDF8]">Live Feed (Demo)</span>
              <h2 className="font-display text-3xl font-bold mt-1">Explore Civic Issues</h2>
            </div>
            <Link to="/citizen" className="text-sm font-semibold text-[#13C6B0] hover:underline flex items-center gap-1">
              Open Citizen Portal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {issues.slice(0, 3).map((issue) => (
              <motion.div key={issue.id} whileHover={{ y: -4 }} className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <SeverityBadge severity={issue.severity} />
                    <StatusBadge status={issue.status} />
                  </div>
                  <h3 className="font-display font-bold text-base">{issue.title}</h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-2 line-clamp-2">{issue.description}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]">
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#39BDF8]" />
                    {issue.ward}
                  </span>
                  <span className="font-mono">{issue.id}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE CIVIC IMPACT MAP */}
      <section id="civic-impact-map" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#13C6B0]">Geospatial Intelligence</span>
            <h2 className="font-display text-3xl font-bold mt-1">Interactive Civic Impact Map</h2>
          </div>
          <CivicMap issues={issues} height="420px" />
        </div>
      </section>

      {/* 5 & 6. COMMUNITY IMPACT & TRANSPARENCY */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="glass-panel rounded-3xl p-8">
            <Users className="w-8 h-8 text-[#13C6B0] mb-4" />
            <h3 className="font-display text-2xl font-bold">Community Impact</h3>
            <p className="text-sm text-[var(--text-secondary)] mt-2">
              Citizens upvote urgent neighbourhood issues, track ward-level progress, and collaborate
              with local authorities for faster resolution.
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-8">
            <ShieldCheck className="w-8 h-8 text-[#64D99A] mb-4" />
            <h3 className="font-display text-2xl font-bold">Transparency & Accountability</h3>
            <p className="text-sm text-[var(--text-secondary)] mt-2">
              Field officer completions never auto-close a ticket. Every resolution requires
              documented evidence and citizen verification.
            </p>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-8 sm:p-12 text-center bg-gradient-to-br from-[#10152B] via-[#28265F] to-[#10152B] text-white border border-white/15 shadow-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Ready to Transform Your Neighbourhood?
            </h2>
            <p className="text-slate-300 mt-3 max-w-xl mx-auto text-sm sm:text-base">
              Submit an issue with AI-assisted triage or explore the Authority Command Centre.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link to="/report" className="aurora-btn-primary px-6 py-3 rounded-2xl text-sm font-semibold">
                Start Guided Report
              </Link>
              <Link to="/authority" className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-sm font-semibold transition-colors">
                Open Command Centre
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="border-t border-[var(--border-subtle)] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#13C6B0]" />
            <span>CIVIORA AI — Aurora Intelligence Platform</span>
          </div>
          <div className="font-mono">Demo Telemetry & Rule-Based AI Estimator</div>
        </div>
      </footer>
    </PageTransition>
  );
};
