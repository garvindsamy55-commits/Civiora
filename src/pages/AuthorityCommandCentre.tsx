import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Activity, AlertTriangle, CheckCircle2, Search, ShieldAlert } from 'lucide-react';
import { PageTransition, SeverityBadge, StatusBadge } from '../components/AuroraUI';
import { CivicMap } from '../components/CivicMap';
import { useCivic } from '../context/CivicContext';

const TREND_DATA = [
  { day: 'Mon', reported: 18, resolved: 14 },
  { day: 'Tue', reported: 24, resolved: 19 },
  { day: 'Wed', reported: 21, resolved: 22 },
  { day: 'Thu', reported: 29, resolved: 25 },
  { day: 'Fri', reported: 34, resolved: 28 },
  { day: 'Sat', reported: 22, resolved: 24 },
  { day: 'Sun', reported: 16, resolved: 19 },
];

const DEPT_DATA = [
  { dept: 'Roads', sla: 92 },
  { dept: 'Water', sla: 88 },
  { dept: 'Waste', sla: 95 },
  { dept: 'Drainage', sla: 84 },
  { dept: 'Grid', sla: 97 },
];

export const AuthorityCommandCentre: React.FC = () => {
  const { issues, updateIssueStatus } = useCivic();
  const [search, setSearch] = useState('');

  const filtered = issues.filter(
    (i) =>
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.id.toLowerCase().includes(search.toLowerCase()) ||
      i.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageTransition className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Command Header */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-[#7957FF]/30">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#39BDF8]">
            Smart City Control Room • Demo Telemetry
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            Authority Command Centre
          </h1>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-mono">
          <div className="px-3.5 py-2 rounded-xl bg-[#FF756E]/15 text-[#FF756E] border border-[#FF756E]/30 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            {issues.filter((i) => i.severity === 'critical').length} Critical
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#64D99A]/15 text-[#64D99A] border border-[#64D99A]/30 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            91.4% SLA Compliance
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#13C6B0]" />
              Weekly Issue Trends (Demo)
            </h2>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_DATA}>
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="reported" stroke="#7957FF" fill="#7957FF" fillOpacity={0.25} />
                <Area type="monotone" dataKey="resolved" stroke="#13C6B0" fill="#13C6B0" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#39BDF8]" />
              Department SLA Performance (%)
            </h2>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEPT_DATA}>
                <XAxis dataKey="dept" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="sla" fill="#39BDF8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Geospatial Map */}
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold">Citywide Issue Distribution</h2>
        <CivicMap issues={filtered} height="340px" />
      </div>

      {/* Issue Management Table */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold">Issue Management Queue</h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, title, or dept..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                <th className="py-3 pr-4">ID</th>
                <th className="py-3 pr-4">Issue</th>
                <th className="py-3 pr-4">Severity</th>
                <th className="py-3 pr-4">Department</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.map((issue) => (
                <tr key={issue.id} className="hover:bg-white/5">
                  <td className="py-3.5 pr-4 font-mono text-xs">{issue.id}</td>
                  <td className="py-3.5 pr-4 font-medium max-w-xs truncate">{issue.title}</td>
                  <td className="py-3.5 pr-4"><SeverityBadge severity={issue.severity} /></td>
                  <td className="py-3.5 pr-4 text-xs text-[var(--text-secondary)]">{issue.department}</td>
                  <td className="py-3.5 pr-4"><StatusBadge status={issue.status} /></td>
                  <td className="py-3.5">
                    {issue.status === 'reported' && (
                      <button
                        onClick={() => updateIssueStatus(issue.id, 'in_progress')}
                        className="px-3 py-1.5 rounded-lg bg-[#39BDF8]/20 text-[#39BDF8] text-xs font-semibold hover:bg-[#39BDF8]/30 cursor-pointer"
                      >
                        Dispatch Crew
                      </button>
                    )}
                    {issue.status !== 'reported' && (
                      <span className="text-xs text-[var(--text-muted)] font-mono">Managed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageTransition>
  );
};
