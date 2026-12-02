import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X, PlusCircle, LogIn, User } from 'lucide-react';
import { AuroraLogo } from './AuroraUI';
import { useTheme } from '../context/ThemeContext';
import { useCivic } from '../context/CivicContext';

const NAV_LINKS = [
  { path: '/home', label: 'Home' },
  { path: '/citizen', label: 'Citizen Portal' },
  { path: '/authority', label: 'Command Centre' },
  { path: '/field', label: 'Field Ops' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useCivic();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-panel border-b border-[var(--glass-border)] py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="focus:outline-none">
          <AuroraLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full glass-panel">
          {NAV_LINKS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  active ? 'text-[#0B0F1F] dark:text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#13C6B0]/25 to-[#39BDF8]/25 border border-[#13C6B0]/40"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl glass-panel text-[var(--text-secondary)] hover:text-[#13C6B0] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>

          <Link
            to="/auth"
            className="px-3.5 py-2 rounded-xl glass-panel text-sm font-medium flex items-center gap-2 hover:border-[#7957FF]/50 transition-colors"
          >
            {user ? (
              <>
                <User className="w-4 h-4 text-[#7957FF]" />
                <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 text-[#39BDF8]" />
                <span>Sign In</span>
              </>
            )}
          </Link>

          <Link
            to="/report"
            className="aurora-btn-primary px-4 py-2 rounded-xl text-sm flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            Report Issue
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl glass-panel text-[var(--text-secondary)]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-xl glass-panel text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-t border-[var(--glass-border)] mt-2 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium ${
                    location.pathname === item.path
                      ? 'bg-[#13C6B0]/15 text-[#13C6B0] border border-[#13C6B0]/30'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="h-px bg-[var(--border-subtle)] my-1" />
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 text-[var(--text-secondary)]"
              >
                <LogIn className="w-4 h-4 text-[#7957FF]" />
                {user ? `Account (${user.name})` : 'Sign In / Register'}
              </Link>
              <Link
                to="/report"
                onClick={() => setMobileOpen(false)}
                className="aurora-btn-primary px-4 py-2.5 rounded-xl text-sm text-center font-semibold"
              >
                + Report a Problem
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
