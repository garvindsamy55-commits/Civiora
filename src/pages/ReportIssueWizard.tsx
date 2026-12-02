import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  LocateFixed,
  MapPin,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { PageTransition, SeverityBadge } from '../components/AuroraUI';
import { CIVIC_CATEGORIES, classifyCivicIssue } from '../data/mockCivicData';
import { CivicMap } from '../components/CivicMap';
import { useCivic } from '../context/CivicContext';

const STEPS = ['Category', 'Describe', 'Location', 'AI Assessment', 'Review'];

export const ReportIssueWizard: React.FC = () => {
  const { issues, addIssue, user } = useCivic();
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState('roads');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [locationText, setLocationText] = useState('Sector 7, Central Avenue');
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({ lat: 28.6139, lng: 77.209 });
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const aiResult = classifyCivicIssue(title || 'Civic issue', description || '', category, issues);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationText(`GPS: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
      },
      () => {
        setLocationText('Ward 12 - Central (Fallback Demo GPS)');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSubmit = () => {
    const newId = `CIV-2026-${Math.floor(1050 + Math.random() * 899)}`;
    addIssue({
      id: newId,
      title: title || 'Reported Civic Issue',
      description: description || 'Submitted via CIVIORA AI Guided Wizard.',
      category: aiResult.predictedCategory,
      severity: aiResult.severity,
      severityScore: aiResult.severityScore,
      status: 'reported',
      location: locationText,
      ward: user?.ward || 'Ward 12 - Central',
      lat: coords.lat,
      lng: coords.lng,
      department: aiResult.recommendedDepartment,
      reportedBy: user?.name || 'Citizen',
      reportedAt: 'Just now',
      slaHours: aiResult.severity === 'critical' ? 12 : 24,
      upvotes: 1,
      aiConfidence: aiResult.confidence,
      imageUrl: imagePreview || undefined,
      timeline: [
        { label: 'Reported by Citizen', time: 'Just now', done: true },
        { label: `AI Classified (${aiResult.severity.toUpperCase()})`, time: 'Just now', done: true },
      ],
    });
    setSubmittedId(newId);
  };

  if (submittedId) {
    return (
      <PageTransition className="max-w-2xl mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-panel rounded-3xl p-10 space-y-5"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#64D99A]/20 text-[#64D99A] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="font-display text-3xl font-bold">Issue Reported Successfully</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Your complaint has been logged and routed to <strong className="text-[var(--text-primary)]">{aiResult.recommendedDepartment}</strong>.
          </p>
          <div className="inline-block px-4 py-2 rounded-xl bg-[#10152B] text-[#13C6B0] font-mono text-sm border border-[#13C6B0]/30">
            Tracking ID: {submittedId}
          </div>
          <div className="pt-4 flex justify-center gap-3">
            <Link to="/citizen" className="aurora-btn-primary px-6 py-3 rounded-2xl text-sm">
              Track in Citizen Portal
            </Link>
          </div>
        </motion.div>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-[#13C6B0]">
          Smart Issue Reporting
        </span>
        <h1 className="font-display text-3xl font-bold mt-1">Guided Civic Report</h1>
      </div>

      {/* Progress Bar */}
      <div className="glass-panel rounded-2xl p-4">
        <div className="flex items-center justify-between gap-2">
          {STEPS.map((label, idx) => (
            <div key={label} className="flex-1 flex flex-col items-center gap-1.5">
              <div
                className={`w-full h-1.5 rounded-full transition-colors ${
                  idx <= step ? 'bg-gradient-to-r from-[#13C6B0] to-[#39BDF8]' : 'bg-[var(--border-subtle)]'
                }`}
              />
              <span className={`text-[11px] font-medium hidden sm:block ${idx === step ? 'text-[#13C6B0]' : 'text-[var(--text-muted)]'}`}>
                {idx + 1}. {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
        >
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold">1. Select Issue Category</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {CIVIC_CATEGORIES.map((cat) => {
                  const selected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'border-[#13C6B0] bg-[#13C6B0]/10 shadow-lg'
                          : 'border-[var(--glass-border)] hover:border-white/30'
                      }`}
                    >
                      <div className={`w-8 h-2 rounded-full bg-gradient-to-r ${cat.gradient} mb-3`} />
                      <div className="font-display font-semibold text-sm">{cat.label}</div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-1">{cat.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-bold">2. Describe the Problem</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5">Issue Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Deep pothole near Central School"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-sm focus:outline-none focus:border-[#13C6B0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5">Detailed Description</label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe severity, hazards, and landmarks..."
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-sm focus:outline-none focus:border-[#13C6B0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5">Photo Evidence (Optional)</label>
                  <label className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-[var(--glass-border)] hover:border-[#13C6B0]/60 cursor-pointer transition-colors">
                    <UploadCloud className="w-7 h-7 text-[#39BDF8] mb-2" />
                    <span className="text-xs text-[var(--text-secondary)]">Click to upload image evidence</span>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </label>
                  {imagePreview && (
                    <img src={imagePreview} alt="Preview" className="mt-3 h-32 rounded-xl object-cover border border-[var(--glass-border)]" />
                  )}
                </div>
              </div>

              {/* Live Rule-Based AI Preview */}
              {(title.length > 3 || description.length > 5) && (
                <div className="p-4 rounded-2xl bg-[#7957FF]/10 border border-[#7957FF]/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#7957FF]">
                    <span className="flex items-center gap-1.5">
                      <Brain className="w-4 h-4" /> RULE-BASED AI ESTIMATE (DEMO)
                    </span>
                    <span>{aiResult.confidence}% Confidence</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span>Category: <strong>{aiResult.categoryLabel}</strong></span>
                    <SeverityBadge severity={aiResult.severity} />
                    <span>Dept: <strong>{aiResult.recommendedDepartment}</strong></span>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold">3. Pin Location</h2>
                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  className="px-3.5 py-2 rounded-xl glass-panel text-xs font-medium flex items-center gap-1.5 text-[#39BDF8] cursor-pointer"
                >
                  <LocateFixed className="w-4 h-4" />
                  Use Current Location
                </button>
              </div>
              <input
                type="text"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-sm"
                placeholder="Street, landmark, or ward"
              />
              <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#13C6B0]" />
                Click anywhere on the map to place the issue pin.
              </p>
              <CivicMap
                issues={issues}
                height="300px"
                interactiveSelect
                selectedCoords={coords}
                onSelectCoords={(c) => {
                  setCoords(c);
                  setLocationText(`Pinned: ${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}`);
                }}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#7957FF]">
                <Sparkles className="w-4 h-4" />
                AI ASSESSMENT (RULE-BASED DEMO ESTIMATOR)
              </div>
              <h2 className="font-display text-xl font-bold">4. Intelligent Triage Summary</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[var(--bg-primary)]/70 border border-[var(--glass-border)]">
                  <div className="text-xs text-[var(--text-muted)]">Predicted Category</div>
                  <div className="font-display font-bold text-lg mt-1">{aiResult.categoryLabel}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[var(--bg-primary)]/70 border border-[var(--glass-border)]">
                  <div className="text-xs text-[var(--text-muted)]">Severity & Priority</div>
                  <div className="flex items-center gap-2 mt-1">
                    <SeverityBadge severity={aiResult.severity} />
                    <span className="font-mono text-sm font-bold">{aiResult.severityScore}/100</span>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[var(--bg-primary)]/70 border border-[var(--glass-border)]">
                  <div className="text-xs text-[var(--text-muted)]">Recommended Department</div>
                  <div className="font-semibold text-sm mt-1 text-[#13C6B0]">{aiResult.recommendedDepartment}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[var(--bg-primary)]/70 border border-[var(--glass-border)]">
                  <div className="text-xs text-[var(--text-muted)]">Duplicate Check</div>
                  <div className="text-xs mt-1">
                    {aiResult.possibleDuplicate
                      ? `Similar to ${aiResult.possibleDuplicate.id}`
                      : 'No active duplicate detected'}
                  </div>
                </div>
              </div>
              <p className="text-xs text-[var(--text-secondary)] bg-[#7957FF]/10 p-3.5 rounded-xl border border-[#7957FF]/25">
                {aiResult.explanation}
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold">5. Review & Submit</h2>
              <div className="p-4 rounded-2xl bg-[var(--bg-primary)]/70 border border-[var(--glass-border)] space-y-2 text-sm">
                <div><span className="text-[var(--text-muted)]">Title:</span> <strong>{title || 'Reported Civic Issue'}</strong></div>
                <div><span className="text-[var(--text-muted)]">Category:</span> {aiResult.categoryLabel}</div>
                <div><span className="text-[var(--text-muted)]">Location:</span> {locationText}</div>
                <div><span className="text-[var(--text-muted)]">Department:</span> {aiResult.recommendedDepartment}</div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-4 py-2.5 rounded-xl glass-panel text-sm font-medium flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="aurora-btn-primary px-5 py-2.5 rounded-xl text-sm flex items-center gap-1.5 cursor-pointer"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="aurora-btn-violet px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Submit Civic Report
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </PageTransition>
  );
};
