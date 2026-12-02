import React, { useState } from 'react';
import { CheckCircle2, MapPin, Navigation, Wrench } from 'lucide-react';
import { PageTransition, SeverityBadge, StatusBadge } from '../components/AuroraUI';
import { useCivic } from '../context/CivicContext';

export const FieldOfficerPortal: React.FC = () => {
  const { issues, updateIssueStatus } = useCivic();
  const [notes, setNotes] = useState<Record<string, string>>({});

  const assignedTasks = issues.filter(
    (i) => i.status === 'in_progress' || i.status === 'reported' || i.status === 'field_completed'
  );

  return (
    <PageTransition className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="glass-panel rounded-3xl p-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#13C6B0] uppercase">
          <Wrench className="w-4 h-4" />
          Field Operations • Mobile-First
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">Assigned Field Tasks</h1>
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          Completing a task marks it as Pending Citizen Verification—never auto-closed.
        </p>
      </div>

      <div className="space-y-4">
        {assignedTasks.map((task) => (
          <div key={task.id} className="glass-panel rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-xs text-[var(--text-muted)]">{task.id}</span>
                <h2 className="font-display font-bold text-lg">{task.title}</h2>
              </div>
              <StatusBadge status={task.status} />
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <SeverityBadge severity={task.severity} />
              <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 text-[#39BDF8]" />
                {task.location}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`https://www.openstreetmap.org/?mlat=${task.lat}&mlon=${task.lng}#map=16/${task.lat}/${task.lng}`}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl glass-panel text-xs font-medium flex items-center gap-1.5 text-[#39BDF8]"
              >
                <Navigation className="w-3.5 h-3.5" />
                Navigate
              </a>
            </div>

            {task.status !== 'field_completed' && (
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                <textarea
                  rows={2}
                  value={notes[task.id] || ''}
                  onChange={(e) => setNotes({ ...notes, [task.id]: e.target.value })}
                  placeholder="Enter resolution notes & work completed..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-xs"
                />
                <button
                  onClick={() =>
                    updateIssueStatus(
                      task.id,
                      'field_completed',
                      notes[task.id] || 'Field crew completed repair. Awaiting citizen verification.'
                    )
                  }
                  className="w-full aurora-btn-primary py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Field Completion
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </PageTransition>
  );
};
