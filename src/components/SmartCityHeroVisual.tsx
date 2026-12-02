import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, CheckCircle2, Cpu, MapPin, Radio, ShieldAlert } from 'lucide-react';

const FLOATING_NODES = [
  {
    id: 1,
    label: 'Critical — School Road Pothole',
    sub: 'Public Works • 96% AI Confidence',
    color: '#FF756E',
    icon: ShieldAlert,
    pos: 'top-6 left-4 sm:left-6',
    delay: 0,
  },
  {
    id: 2,
    label: 'High — Water Main Leakage',
    sub: 'Water Board • Ward 04',
    color: '#FFB547',
    icon: AlertTriangle,
    pos: 'top-20 right-4 sm:right-6',
    delay: 0.25,
  },
  {
    id: 3,
    label: 'Resolved — Streetlight #402',
    sub: 'Citizen Verified • 3h ago',
    color: '#64D99A',
    icon: CheckCircle2,
    pos: 'bottom-16 left-4 sm:left-8',
    delay: 0.45,
  },
  {
    id: 4,
    label: 'AI Detected — Drainage Blockage',
    sub: 'Stormwater • Priority 81/100',
    color: '#39BDF8',
    icon: Cpu,
    pos: 'bottom-6 right-4 sm:right-8',
    delay: 0.65,
  },
];

export const SmartCityHeroVisual: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number>(1);

  return (
    <div className="relative w-full h-[430px] sm:h-[490px] rounded-3xl glass-panel overflow-hidden p-5 flex flex-col justify-between">
      {/* Top Telemetry Bar */}
      <div className="relative z-20 flex items-center justify-between">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#10152B]/80 border border-white/10 text-xs font-mono text-[#13C6B0]">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>AURORA GRID • DEMO TELEMETRY</span>
        </div>
        <div className="px-3 py-1 rounded-full bg-[#7957FF]/20 border border-[#7957FF]/40 text-[11px] font-mono text-[#EEEAFE]">
          AI ENGINE: ACTIVE
        </div>
      </div>

      {/* Central Smart City Globe / Grid SVG */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80">
          {/* Outer Rotating Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-[#13C6B0]/30"
          />
          {/* Inner Counter-Rotating Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-6 rounded-full border border-[#7957FF]/35"
          />
          {/* Core Glow */}
          <div className="absolute inset-12 rounded-full bg-gradient-to-tr from-[#13C6B0]/20 via-[#39BDF8]/15 to-[#7957FF]/25 blur-xl" />

          {/* SVG Connection Lines & Nodes */}
          <svg viewBox="0 0 200 200" className="w-full h-full relative z-10">
            <line x1="40" y1="55" x2="100" y2="100" stroke="#FF756E" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <line x1="160" y1="65" x2="100" y2="100" stroke="#FFB547" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <line x1="50" y1="150" x2="100" y2="100" stroke="#64D99A" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <line x1="155" y1="145" x2="100" y2="100" stroke="#39BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />

            {/* Central AI Hub */}
            <circle cx="100" cy="100" r="14" fill="#10152B" stroke="#13C6B0" strokeWidth="2" />
            <circle cx="100" cy="100" r="5" fill="#13C6B0" />

            {/* City Markers */}
            <circle cx="40" cy="55" r="5" fill="#FF756E" />
            <circle cx="160" cy="65" r="5" fill="#FFB547" />
            <circle cx="50" cy="150" r="5" fill="#64D99A" />
            <circle cx="155" cy="145" r="5" fill="#39BDF8" />
          </svg>
        </div>
      </div>

      {/* Floating Issue Notification Cards */}
      {FLOATING_NODES.map((node) => {
        const Icon = node.icon;
        const isSelected = activeNode === node.id;
        return (
          <motion.button
            key={node.id}
            type="button"
            onClick={() => setActiveNode(node.id)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: [0, -4, 0] }}
            transition={{
              opacity: { duration: 0.5, delay: node.delay },
              y: { duration: 4 + node.id, repeat: Infinity, ease: 'easeInOut' },
            }}
            className={`absolute ${node.pos} z-20 text-left px-3.5 py-2.5 rounded-2xl glass-panel border transition-all cursor-pointer max-w-[230px] ${
              isSelected ? 'scale-105 border-[#13C6B0]' : 'border-white/15 hover:border-white/30'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <div
                className="p-1.5 rounded-lg shrink-0"
                style={{ backgroundColor: `${node.color}22`, color: node.color }}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate text-[var(--text-primary)]">{node.label}</p>
                <p className="text-[10px] font-mono text-[var(--text-muted)] truncate">{node.sub}</p>
              </div>
            </div>
          </motion.button>
        );
      })}

      {/* Bottom Scanner Bar */}
      <div className="relative z-20 mt-auto flex items-center justify-between pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-[#39BDF8]" />
          <span>12 Active Wards Monitored</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#64D99A]">
          <Activity className="w-3.5 h-3.5" />
          <span>SLA Tracking On</span>
        </div>
      </div>
    </div>
  );
};
