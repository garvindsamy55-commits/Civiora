import type { IssueSeverity, IssueStatus } from '../components/AuroraUI';

export interface CivicCategory {
  id: string;
  label: string;
  department: string;
  color: string;
  gradient: string;
  description: string;
}

export const CIVIC_CATEGORIES: CivicCategory[] = [
  {
    id: 'roads',
    label: 'Roads & Potholes',
    department: 'Public Works & Highways',
    color: '#FF756E',
    gradient: 'from-[#FF756E] to-[#FFB547]',
    description: 'Road damage, potholes, broken sidewalks, and traffic hazards',
  },
  {
    id: 'garbage',
    label: 'Garbage & Sanitation',
    department: 'Municipal Solid Waste',
    color: '#FFB547',
    gradient: 'from-[#FFB547] to-[#64D99A]',
    description: 'Overflowing bins, illegal dumping, street sweeping',
  },
  {
    id: 'water',
    label: 'Water Supply',
    department: 'Water & Utilities Board',
    color: '#39BDF8',
    gradient: 'from-[#39BDF8] to-[#13C6B0]',
    description: 'Pipe bursts, water main leakage, contamination, low pressure',
  },
  {
    id: 'drainage',
    label: 'Drainage & Flooding',
    department: 'Stormwater & Drainage',
    color: '#7957FF',
    gradient: 'from-[#7957FF] to-[#39BDF8]',
    description: 'Blocked drains, waterlogging, sewage overflow',
  },
  {
    id: 'streetlights',
    label: 'Streetlights',
    department: 'Urban Electrical Grid',
    color: '#13C6B0',
    gradient: 'from-[#13C6B0] to-[#64D99A]',
    description: 'Non-functional lamps, flickering poles, dark corridors',
  },
  {
    id: 'infrastructure',
    label: 'Public Infrastructure',
    department: 'Civic Engineering Dept',
    color: '#39BDF8',
    gradient: 'from-[#28265F] to-[#7957FF]',
    description: 'Damaged bus stops, park benches, public restrooms',
  },
  {
    id: 'safety',
    label: 'Public Safety',
    department: 'Urban Safety & Enforcement',
    color: '#FF756E',
    gradient: 'from-[#FF756E] to-[#7957FF]',
    description: 'Exposed wires, fallen trees, unsafe structures',
  },
  {
    id: 'other',
    label: 'Other Issues',
    department: 'General Civic Desk',
    color: '#94A3B8',
    gradient: 'from-[#64748B] to-[#39BDF8]',
    description: 'Any other urban civic concern not listed above',
  },
];

export interface CivicIssue {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: IssueSeverity;
  severityScore: number;
  status: IssueStatus;
  location: string;
  ward: string;
  lat: number;
  lng: number;
  department: string;
  reportedBy: string;
  reportedAt: string;
  slaHours: number;
  upvotes: number;
  aiConfidence: number;
  imageUrl?: string;
  afterImageUrl?: string;
  resolutionNotes?: string;
  timeline: { label: string; time: string; done: boolean }[];
}

export const INITIAL_ISSUES: CivicIssue[] = [
  {
    id: 'CIV-2026-1042',
    title: 'Deep pothole near Central School intersection',
    description: 'Large crater-like pothole causing severe traffic slowdowns and two-wheeler skids near the school crosswalk.',
    category: 'roads',
    severity: 'critical',
    severityScore: 94,
    status: 'in_progress',
    location: 'School Road & 4th Cross, Sector 7',
    ward: 'Ward 12 - Central',
    lat: 28.6139,
    lng: 77.209,
    department: 'Public Works & Highways',
    reportedBy: 'Aarav Sharma',
    reportedAt: '2 hours ago',
    slaHours: 12,
    upvotes: 48,
    aiConfidence: 96,
    timeline: [
      { label: 'Reported by Citizen', time: '2h ago', done: true },
      { label: 'AI Classified & Prioritized (Critical)', time: '2h ago', done: true },
      { label: 'Dispatched to Public Works Crew #4', time: '1h ago', done: true },
      { label: 'Field Resolution & Citizen Verification', time: 'Pending', done: false },
    ],
  },
  {
    id: 'CIV-2026-1041',
    title: 'Main water pipeline leakage flooding avenue',
    description: 'Pressurized clean water leaking continuously from underground valve, flooding the pedestrian walkway.',
    category: 'water',
    severity: 'high',
    severityScore: 86,
    status: 'reported',
    location: 'Aurora Avenue, Block B',
    ward: 'Ward 04 - North',
    lat: 28.6225,
    lng: 77.218,
    department: 'Water & Utilities Board',
    reportedBy: 'Priya Nair',
    reportedAt: '4 hours ago',
    slaHours: 24,
    upvotes: 31,
    aiConfidence: 93,
    timeline: [
      { label: 'Reported by Citizen', time: '4h ago', done: true },
      { label: 'AI Classified & Prioritized (High)', time: '4h ago', done: true },
      { label: 'Department Assignment', time: 'Queued', done: false },
      { label: 'Field Resolution & Citizen Verification', time: 'Pending', done: false },
    ],
  },
  {
    id: 'CIV-2026-1038',
    title: 'Streetlight #402 outage along Metro Walk',
    description: 'Four consecutive LED streetlamps are off since last night, making the pedestrian stretch completely dark.',
    category: 'streetlights',
    severity: 'medium',
    severityScore: 62,
    status: 'verified_resolved',
    location: 'Metro Walk Corridor, Phase 2',
    ward: 'Ward 08 - East',
    lat: 28.609,
    lng: 77.224,
    department: 'Urban Electrical Grid',
    reportedBy: 'Rohan Verma',
    reportedAt: '1 day ago',
    slaHours: 48,
    upvotes: 19,
    aiConfidence: 91,
    resolutionNotes: 'Replaced faulty relay switch and restored all 4 LED fixtures.',
    timeline: [
      { label: 'Reported by Citizen', time: '1d ago', done: true },
      { label: 'AI Classified & Prioritized (Medium)', time: '1d ago', done: true },
      { label: 'Field Officer Completed Repair', time: '6h ago', done: true },
      { label: 'Citizen Verified Resolution', time: '3h ago', done: true },
    ],
  },
  {
    id: 'CIV-2026-1035',
    title: 'Stormwater drainage blockage near Market Square',
    description: 'Clogged storm drain causing stagnant water accumulation and foul odor near vegetable market.',
    category: 'drainage',
    severity: 'high',
    severityScore: 81,
    status: 'field_completed',
    location: 'Market Square East Gate',
    ward: 'Ward 12 - Central',
    lat: 28.617,
    lng: 77.199,
    department: 'Stormwater & Drainage',
    reportedBy: 'Meera Iyer',
    reportedAt: '18 hours ago',
    slaHours: 24,
    upvotes: 27,
    aiConfidence: 89,
    resolutionNotes: 'Hydro-jetting completed; drain grate cleared of plastic debris. Awaiting citizen confirmation.',
    timeline: [
      { label: 'Reported by Citizen', time: '18h ago', done: true },
      { label: 'AI Classified & Prioritized (High)', time: '18h ago', done: true },
      { label: 'Field Officer Marked Complete', time: '2h ago', done: true },
      { label: 'Awaiting Citizen Verification', time: 'Pending', done: false },
    ],
  },
  {
    id: 'CIV-2026-1030',
    title: 'Overflowing community waste compactor',
    description: 'Garbage compactor bin has not been cleared for 48 hours, spilling onto the service lane.',
    category: 'garbage',
    severity: 'medium',
    severityScore: 68,
    status: 'in_progress',
    location: 'Green Park Lane 3',
    ward: 'Ward 15 - South',
    lat: 28.602,
    lng: 77.206,
    department: 'Municipal Solid Waste',
    reportedBy: 'Kabir Mehta',
    reportedAt: '9 hours ago',
    slaHours: 36,
    upvotes: 14,
    aiConfidence: 94,
    timeline: [
      { label: 'Reported by Citizen', time: '9h ago', done: true },
      { label: 'AI Classified & Prioritized (Medium)', time: '9h ago', done: true },
      { label: 'Collection Truck En Route', time: '1h ago', done: true },
      { label: 'Field Resolution & Citizen Verification', time: 'Pending', done: false },
    ],
  },
];

export interface AIClassificationResult {
  predictedCategory: string;
  categoryLabel: string;
  confidence: number;
  severity: IssueSeverity;
  severityScore: number;
  recommendedDepartment: string;
  possibleDuplicate: CivicIssue | null;
  explanation: string;
  isDemoEstimator: true;
}

export function classifyCivicIssue(
  title: string,
  description: string,
  selectedCategory?: string,
  existingIssues: CivicIssue[] = INITIAL_ISSUES
): AIClassificationResult {
  const text = `${title} ${description}`.toLowerCase();

  let catId = selectedCategory || 'other';
  if (/pothole|road|asphalt|traffic|sidewalk|crater/.test(text)) catId = 'roads';
  else if (/water|pipe|leak|burst|contamination|tap/.test(text)) catId = 'water';
  else if (/drain|flood|sewage|waterlog|clog/.test(text)) catId = 'drainage';
  else if (/garbage|trash|waste|dump|bin|smell/.test(text)) catId = 'garbage';
  else if (/light|lamp|dark|pole|flicker/.test(text)) catId = 'streetlights';
  else if (/wire|tree|danger|hazard|spark|collapse/.test(text)) catId = 'safety';

  const cat = CIVIC_CATEGORIES.find((c) => c.id === catId) || CIVIC_CATEGORIES[7];

  let severity: IssueSeverity = 'medium';
  let severityScore = 60;

  if (/school|hospital|critical|burst|exposed|collapse|flood|accident|severe|urgent/.test(text)) {
    severity = 'critical';
    severityScore = 92;
  } else if (/major|large|overflow|leak|blocked|high|dark/.test(text)) {
    severity = 'high';
    severityScore = 78;
  } else if (/minor|small|cosmetic|faded/.test(text)) {
    severity = 'low';
    severityScore = 35;
  }

  const possibleDuplicate =
    existingIssues.find(
      (issue) =>
        issue.category === catId &&
        (text.includes(issue.ward.toLowerCase()) ||
          issue.title.toLowerCase().split(' ').some((w) => w.length > 4 && text.includes(w)))
    ) || null;

  const confidence = Math.min(97, Math.max(76, 82 + Math.floor(text.length / 25)));

  return {
    predictedCategory: cat.id,
    categoryLabel: cat.label,
    confidence,
    severity,
    severityScore,
    recommendedDepartment: cat.department,
    possibleDuplicate,
    explanation: `Rule-based estimator matched ${cat.label} keywords and assessed ${severity.toUpperCase()} priority (${severityScore}/100) for ${cat.department}.`,
    isDemoEstimator: true,
  };
}
