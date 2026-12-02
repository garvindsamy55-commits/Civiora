import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  MapPin,
  PlusCircle,
  ThumbsUp,
  Sparkles,
} from 'lucide-react';
import { AnimatedCounter, PageTransition, SeverityBadge, StatusBadge } from '../components/AuroraUI';
import { CivicMap } from '../components/CivicMap';
import { useCivic } from '../context/CivicContext';

export const CitizenPortal: React.FC = () => {
  const { user, issues, upvoteIssue, updateIssueStatus } = useCivic();
  const [filter, setFilter] = useState<string>('all');

  const filteredIssues =
    filter === 'all' ? issues : issues.filter((i) => i.severity === filter || i.status === filter);

  const totalReports = issues.length;
  const inProgress = issues.filter((i) => i.status === 'in_progress').length;
  const resolved = issues.filter((i) => i.status === 'verified_resolved').length;
  const openCitywide = issues.filter((i) => i.status !== 'verified_resolved').length;

  return (
    <PageTransition className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#13C6B0] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Citizen Civic Portal • {user?.ward || 'Ward 12 - Central'}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            Welcome back, {user?.name || 'Citizen'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Track your neighbourhood reports, verify resolutions, and monitor ward telemetry.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="relative p-3 rounded-2xl glass-panel hover:border-[#39BDF8]/50 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-[#39BDF8]" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF756E]" />
          </button>
          <Link to="/report" className="aurora-btn-primary px-5 py-3 rounded-2xl text-sm flex items-center gap-2">
            <PlusCircle className="w-4 h-4" />
            Quick Report
          </Link>
        </div>
      </div>

      {/* 4 Colourful Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reports', value: totalReports, icon: FileText, color: '#7957FF', bg: 'from-[#7957FF]/15 to-transparent' },
          { label: 'Active / In Progress', value: inProgress, icon: Clock, color: '#39BDF8', bg: 'from-[#39BDF8]/15 to-transparent' },
          { label: 'Verified Resolved', value: resolved, icon: CheckCircle2, color: '#64D99A', bg: 'from-[#64D99A]/15 to-transparent' },
          { label: 'Citywide Open Issues', value: openCitywide, icon: Flame, color: '#FFB547', bg: 'from-[#FF756E]/15 to-transparent' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              whileHover={{ y: -3 }}
              className={`glass-panel rounded-2xl p-5 bg-gradient-to-br ${stat.bg}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-muted)]">{stat.label}</span>
                <div className="p-2 rounded-xl" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="font-display text-3xl font-bold mt-3" style={{ color: stat.color }}>
                <AnimatedCounter value={stat.value} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Map + Filters */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold">Nearby Civic Issues Map</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'critical', label: 'Critical' },
              { id: 'high', label: 'High' },
              { id: 'in_progress', label: 'In Progress' },
              { id: 'verified_resolved', label: 'Resolved' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#13C6B0] text-[#0B0F1F] font-semibold'
                    : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <CivicMap issues={filteredIssues} height="360px" />
      </div>

      {/* Issue Feed & Timelines */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold">Complaint Activity & Verification</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {filteredIssues.map((issue) => (
            <div key={issue.id} className="glass-panel rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{issue.id}</span>
                  <h3 className="font-display font-bold text-base mt-0.5">{issue.title}</h3>
                </div>
                <StatusBadge status={issue.status} />
              </div>

              <p className="text-xs text-[var(--text-secondary)]">{issue.description}</p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                <SeverityBadge severity={issue.severity} />
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#39BDF8]" />
                  {issue.location}
                </span>
              </div>

              {/* Timeline */}
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                {issue.timeline.map((step, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          step.done ? 'bg-[#64D99A]' : 'bg-slate-500/40'
                        }`}
                      />
                      <span className={step.done ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}>
                        {step.label}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">{step.time}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => upvoteIssue(issue.id)}
                  className="px-3 py-1.5 rounded-xl glass-panel text-xs font-medium flex items-center gap-1.5 hover:border-[#13C6B0]/50 cursor-pointer"
                >
                  <ThumbsUp className="w-3.5 h-3.5 text-[#13C6B0]" />
                  <span>{issue.upvotes} Upvotes</span>
                </button>

                {issue.status === 'field_completed' && (
                  <button
                    onClick={() => updateIssueStatus(issue.id, 'verified_resolved')}
                    className="aurora-btn-primary px-3.5 py-1.5 rounded-xl text-xs cursor-pointer"
                  >
                    Verify Resolution
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};
