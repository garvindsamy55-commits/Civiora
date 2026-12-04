# CIVIORA AI — Aurora Intelligence

> **Your City. Your Voice. Intelligent Action. Real Impact.**  
> A next-generation civic intelligence and urban problem-resolution platform built with React, TypeScript, Tailwind CSS, Framer Motion, Recharts, and Leaflet.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-13C6B0?style=for-the-badge)](https://garvindsamy55-commits.github.io/CIVIORA-AI/)
[![React](https://img.shields.io/badge/React-19-39BDF8?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-7957FF?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-13C6B0?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Animated-7957FF?style=for-the-badge)](https://www.framer.com/motion/)

---

## Live Demo & Repository

- **Live Application**: https://garvindsamy55-commits.github.io/CIVIORA-AI/
- **Source Repository**: https://github.com/garvindsamy55-commits/CIVIORA-AI

---

## Screenshots

### 1. Interactive Map Pinning (Guided Issue Wizard)
![Interactive Map Pinning](docs/screenshots/report-location.jpg)

### 2. Guided Review & Submit
![Guided Review & Submit](docs/screenshots/report-review.jpg)

### 3. Instant Tracking Confirmation
![Instant Tracking Confirmation](docs/screenshots/report-success.jpg)

---

## Problem & Solution

Traditional municipal complaint portals suffer from flat forms, poor location accuracy, zero prioritisation, and opaque ticket closures. **CIVIORA AI — Aurora Intelligence** replaces static ticket boxes with an end-to-end civic intelligence workflow:

1. **Guided Multi-Step Intake** — Citizens report issues with category selection, photo evidence, and interactive Leaflet map pinning + GPS.
2. **Intelligent Triage** — A rule-based AI estimator scores severity (`0–100`), detects potential duplicates, and recommends the responsible municipal department.
3. **Command Centre Visibility** — Authorities monitor weekly trends, department SLA compliance, and geospatial clusters in real time.
4. **Accountable Resolution** — Field officers submit completion notes, but tickets remain **Pending Citizen Verification** until the citizen confirms the fix.

---

## Core Modules & Role-Based Workflows

| Role | Route | Capabilities |
| :--- | :--- | :--- |
| **Authentication** | `/#/` | Split-screen sign-in & registration with role selection and dev-only quick access |
| **Aurora Landing** | `/#/home` | Interactive Smart City Grid hero, animated demo telemetry counters, and live civic map |
| **Citizen Portal** | `/#/citizen` | Personalised dashboard, severity/status map filters, timelines, upvoting, and resolution verification |
| **Issue Wizard** | `/#/report` | 5-step guided flow: Category → Describe & Upload → Pin Location → AI Assessment → Review & Submit |
| **Authority Command** | `/#/authority` | Recharts weekly trends, department SLA bars, citywide issue map, and dispatch queue |
| **Field Operations** | `/#/field` | Mobile-first task list with map navigation, resolution notes, and completion submission |
| **Civic AI Assistant** | *Floating* | Interactive assistant with suggested queries and clearly labelled demo fallback mode |

---

## Aurora Intelligence Design System

| Token | Hex | Semantic Usage |
| :--- | :--- | :--- |
| **Midnight Navy** | `#10152B` | Dark surfaces & command panels |
| **Deep Indigo** | `#28265F` | AI panels & gradient containers |
| **Electric Violet** | `#7957FF` | AI intelligence highlights |
| **Aurora Teal** | `#13C6B0` | Primary brand & civic actions |
| **Cyan Blue** | `#39BDF8` | Live telemetry & map indicators |
| **Coral** | `#FF756E` | Critical alerts |
| **Amber** | `#FFB547` | Warnings & pending actions |
| **Lime Green** | `#64D99A` | Verified resolutions |

- **Typography**: `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (telemetry & IDs)
- **Theming**: Full Dark Mode (command-centre) and Light Mode (`Ice White #F6F8FC`) with `prefers-reduced-motion` support

---

## Project Structure

```text
src/
├── components/
│   ├── AuroraUI.tsx             # Themeable badges, animated counters, page transitions
│   ├── CivicAIAssistant.tsx     # Floating Civic AI assistant widget
│   ├── CivicMap.tsx             # Interactive Leaflet map with severity markers & pinning
│   ├── Navbar.tsx               # Sticky navigation bar with theme toggle
│   └── SmartCityHeroVisual.tsx  # Interactive Smart City Grid hero visualisation
├── context/
│   ├── CivicContext.tsx         # Issue state, role-based auth, and status workflows
│   └── ThemeContext.tsx         # Dark / Light mode persistence
├── data/
│   └── mockCivicData.ts         # Demo telemetry & rule-based AI issue classifier
└── pages/
    ├── AuthPage.tsx             # Split-screen login & registration
    ├── AuthorityCommandCentre.tsx
    ├── CitizenPortal.tsx
    ├── FieldOfficerPortal.tsx
    ├── LandingPage.tsx
    └── ReportIssueWizard.tsx    # 5-step guided reporting flow
```

---

## Tech Stack

- **Frontend**: React 19, TypeScript 5, Vite, Tailwind CSS v4
- **Animation**: Framer Motion
- **Data Visualisation**: Recharts
- **Geospatial**: Leaflet & OpenStreetMap
- **Routing**: React Router (`HashRouter`)

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

## Deployment

Configured for automatic deployment to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to `main`.
