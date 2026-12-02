import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useCivic } from '../context/CivicContext';

const SUGGESTED = [
  'How can I report a pothole?',
  'Show critical issues near my area.',
  'How does issue prioritisation work?',
  'What is happening to my complaint?',
];

export const CivicAIAssistant: React.FC = () => {
  const { issues } = useCivic();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    {
      role: 'ai',
      text: 'Hello! I am the CIVIORA Civic Assistant (Demo Rule-Based Mode). Ask me about reporting issues, critical alerts, or complaint status.',
    },
  ]);

  const reply = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes('pothole') || q.includes('report')) {
      return 'Click "Report Issue" in the top bar, choose "Roads & Potholes", add a photo & pin your location on the map. Our AI triage will route it to Public Works.';
    }
    if (q.includes('critical')) {
      const crit = issues.filter((i) => i.severity === 'critical');
      return `There are currently ${crit.length} critical issue(s) active, including "${crit[0]?.title || 'School Road Pothole'}".`;
    }
    if (q.includes('priorit')) {
      return 'Issues are scored 0–100 using location sensitivity (e.g., schools/hospitals), severity keywords, and duplicate report clustering.';
    }
    return `You currently have ${issues.length} tracked civic issues in the demo feed. Open the Citizen Portal to view step-by-step timelines.`;
  };

  const handleSend = (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setMessages((prev) => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'ai', text: reply(msg) }]);
      setTyping(false);
    }, 450);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-3 w-[340px] sm:w-[380px] rounded-3xl glass-panel border border-[#7957FF]/40 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-4 bg-gradient-to-r from-[#10152B] to-[#28265F] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-[#13C6B0]" />
                <div>
                  <div className="font-display font-bold text-sm">CIVIORA AI Assistant</div>
                  <div className="font-mono text-[10px] text-[#39BDF8]">Demo Fallback Mode</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="p-1 hover:bg-white/10 rounded-lg cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-72 overflow-y-auto space-y-3 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl max-w-[85%] ${
                    m.role === 'user'
                      ? 'ml-auto bg-[#13C6B0] text-[#0B0F1F] font-medium'
                      : 'bg-[var(--bg-primary)] border border-[var(--glass-border)]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {typing && <div className="text-[11px] font-mono text-[#7957FF]">AI is thinking...</div>}
            </div>

            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="text-[10px] px-2.5 py-1 rounded-full glass-panel hover:border-[#13C6B0]/50 cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-[var(--border-subtle)] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask CIVIORA AI..."
                className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-xs focus:outline-none"
              />
              <button type="submit" className="p-2 rounded-xl aurora-btn-primary cursor-pointer" aria-label="Send message">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="aurora-btn-violet px-4 py-3.5 rounded-full shadow-2xl flex items-center gap-2 text-sm font-semibold cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span className="hidden sm:inline">Civic AI</span>
      </motion.button>
    </div>
  );
};
