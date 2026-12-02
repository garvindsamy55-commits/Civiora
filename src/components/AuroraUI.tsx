import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Clock, ShieldAlert, Sparkles, Activity } from 'lucide-react';

export const AuroraBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      <div className="absolute inset-0 aurora-grid-bg opacity-40" />
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#13C6B0]/15 blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -25, 0],
          scale: [1, 1.12, 0.94, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-40 w-[560px] h-[560px] rounded-full bg-[#7957FF]/15 blur-[130px]"
      />
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 25, -35, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 left-1/3 w-[480px] h-[480px] rounded-full bg-[#39BDF8]/12 blur-[120px]"
      />
    </div>
  );
};

export const AuroraLogo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const dims = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`relative ${dims} flex items-center justify-center`}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-xl bg-gradient-to-tr from-[#13C6B0] via-[#39BDF8] to-[#7957FF] opacity-80 blur-[2px]"
        />
        <div className="relative w-full h-full rounded-xl bg-[#10152B] border border-white/20 flex items-center justify-center shadow-lg">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path
              d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
              stroke="url(#aurora-grad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="11.5" r="3" fill="#13C6B0" />
            <path d="M12 6.5V8.5M12 14.5V16.5M7 11.5H9M15 11.5H17" stroke="#39BDF8" strokeWidth="1.5" strokeLinecap="round" />
            <defs>
              <linearGradient id="aurora-grad" x1="4" y1="2" x2="20" y2="23" gradientUnits="userSpaceOnUse">
                <stop stopColor="#13C6B0" />
                <stop offset="0.5" stopColor="#39BDF8" />
                <stop offset="1" stopColor="#7957FF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display font-bold text-lg tracking-tight">
          CIVIORA <span className="aurora-gradient-text">AI</span>
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
          Aurora Intelligence
        </span>
      </div>
    </div>
  );
};

export type IssueStatus = 'reported' | 'in_progress' | 'field_completed' | 'verified_resolved';
export type IssueSeverity = 'critical' | 'high' | 'medium' | 'low';

export const StatusBadge: React.FC<{ status: IssueStatus }> = ({ status }) => {
  const config: Record<IssueStatus, { label: string; bg: string; text: string; icon: React.ReactNode }> = {
    reported: {
      label: 'Reported',
      bg: 'bg-[#FFB547]/15 border-[#FFB547]/40',
      text: 'text-[#FFB547]',
      icon: <Clock className="w-3.5 h-3.5" />,
    },
    in_progress: {
      label: 'In Progress',
      bg: 'bg-[#39BDF8]/15 border-[#39BDF8]/40',
      text: 'text-[#39BDF8]',
      icon: <Activity className="w-3.5 h-3.5 animate-pulse" />,
    },
    field_completed: {
      label: 'Pending Verification',
      bg: 'bg-[#7957FF]/15 border-[#7957FF]/40',
      text: 'text-[#7957FF]',
      icon: <Sparkles className="w-3.5 h-3.5" />,
    },
    verified_resolved: {
      label: 'Verified Resolved',
      bg: 'bg-[#64D99A]/15 border-[#64D99A]/40',
      text: 'text-[#64D99A]',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
  };

  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.bg} ${c.text}`}>
      {c.icon}
      {c.label}
    </span>
  );
};

export const SeverityBadge: React.FC<{ severity: IssueSeverity }> = ({ severity }) => {
  const config: Record<IssueSeverity, { label: string; classes: string; icon: React.ReactNode }> = {
    critical: {
      label: 'Critical',
      classes: 'bg-[#FF756E]/15 text-[#FF756E] border-[#FF756E]/40',
      icon: <ShieldAlert className="w-3.5 h-3.5" />,
    },
    high: {
      label: 'High',
      classes: 'bg-[#FFB547]/15 text-[#FFB547] border-[#FFB547]/40',
      icon: <AlertTriangle className="w-3.5 h-3.5" />,
    },
    medium: {
      label: 'Medium',
      classes: 'bg-[#39BDF8]/15 text-[#39BDF8] border-[#39BDF8]/40',
      icon: <Activity className="w-3.5 h-3.5" />,
    },
    low: {
      label: 'Low',
      classes: 'bg-[#64D99A]/15 text-[#64D99A] border-[#64D99A]/40',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
  };

  const c = config[severity];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono uppercase tracking-wider border ${c.classes}`}>
      {c.icon}
      {c.label}
    </span>
  );
};

export const AnimatedCounter: React.FC<{ value: number; suffix?: string; prefix?: string; duration?: number }> = ({
  value,
  suffix = '',
  prefix = '',
  duration = 1.4,
}) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const totalFrames = Math.round(duration * 60);
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplay(Math.round(start + (value - start) * progress));
      if (frame >= totalFrames) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

export const PageTransition: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
