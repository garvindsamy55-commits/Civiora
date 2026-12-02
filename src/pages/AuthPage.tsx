import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles, User } from 'lucide-react';
import { AuroraLogo, PageTransition } from '../components/AuroraUI';
import { useCivic, type UserRole } from '../context/CivicContext';

const ROLES: { id: UserRole; label: string; route: string }[] = [
  { id: 'citizen', label: 'Citizen', route: '/citizen' },
  { id: 'authority', label: 'Municipal Authority', route: '/authority' },
  { id: 'officer', label: 'Field Officer', route: '/field' },
  { id: 'admin', label: 'System Administrator', route: '/authority' },
];

export const AuthPage: React.FC = () => {
  const { login } = useCivic();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<UserRole>('citizen');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selected = ROLES.find((r) => r.id === role) || ROLES[0];
    login({
      name: name || `${selected.label} User`,
      email: email || `${role}@civiora.ai`,
      role,
      ward: 'Ward 12 - Central',
    });
    navigate(selected.route);
  };

  return (
    <PageTransition className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10">
      <div className="max-w-5xl w-full grid lg:grid-cols-2 rounded-3xl overflow-hidden glass-panel shadow-2xl">
        {/* Left Brand Panel */}
        <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-[#10152B] via-[#28265F] to-[#10152B] text-white relative overflow-hidden">
          <AuroraLogo size="lg" />
          <div className="space-y-4 relative z-10 my-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#13C6B0]/20 text-[#13C6B0] text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              SMART CITY ACCESS
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight">
              Unified Civic Intelligence for Citizens & Authorities.
            </h2>
            <p className="text-sm text-slate-300">
              Sign in to report issues, dispatch field crews, or verify municipal resolutions in real time.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#64D99A]" />
            Role-Based Access Control Enabled
          </div>
        </div>

        {/* Right Auth Form */}
        <div className="p-8 sm:p-10 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-2xl font-bold">
              {isRegister ? 'Create Account' : 'Sign In'}
            </h1>
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs font-semibold text-[#13C6B0] hover:underline cursor-pointer"
            >
              {isRegister ? 'Already have an account?' : 'Need an account?'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">Select Role</label>
              <div className="grid grid-cols-2 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer ${
                      role === r.id
                        ? 'border-[#13C6B0] bg-[#13C6B0]/15 text-[#13C6B0]'
                        : 'border-[var(--glass-border)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-xs font-medium mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3.5 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-sm"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium mb-1">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-[var(--text-muted)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@civiora.ai"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-[var(--text-muted)]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-3 text-[var(--text-muted)] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full aurora-btn-primary py-3 rounded-xl text-sm font-semibold cursor-pointer">
              {isRegister ? 'Create CIVIORA Account' : 'Sign In to Platform'}
            </button>
          </form>

          {import.meta.env.DEV && (
            <div className="p-3.5 rounded-xl bg-[#7957FF]/10 border border-[#7957FF]/30 text-[11px] font-mono text-[var(--text-secondary)]">
              <div className="text-[#7957FF] font-bold mb-1">DEV-ONLY QUICK ACCESS</div>
              Select any role above and click Sign In to preview that portal immediately.
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};
