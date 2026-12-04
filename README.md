# CIVIORA AI — Aurora Intelligence

> **Your City. Your Voice. Intelligent Action. Real Impact.**  
> An AI-powered civic intelligence and urban problem-resolution platform built with React, TypeScript, Tailwind CSS, Framer Motion, Recharts, and Leaflet.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-13C6B0?style=for-the-badge)](https://garvindsamy55-commits.github.io/CIVIORA-AI/)
[![React](https://img.shields.io/badge/React-19-39BDF8?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-7957FF?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-13C6B0?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

## Live Demo

- **Live Application**: https://garvindsamy55-commits.github.io/CIVIORA-AI/

## Screenshots

| Interactive Map Pinning | Guided Review & Submit | Instant Tracking Confirmation |
| :---: | :---: | :---: |
| ![Interactive Map Pinning](docs/screenshots/report-location.jpg) | ![Guided Review & Submit](docs/screenshots/report-review.jpg) | ![Instant Tracking Confirmation](docs/screenshots/report-success.jpg) |

---

## Overview

CIVIORA AI transforms everyday civic reporting into accountable municipal action using guided multi-step intake, rule-based AI triage, geospatial mapping, and transparent citizen verification.

## Core Modules

1. **Role-Based Authentication (`/`)** — Split-screen sign-in and registration for **Citizens**, **Municipal Authorities**, **Field Officers**, and **System Administrators**.
2. **Aurora Landing Page (`/#/home`)** — Interactive Smart City Grid hero, animated telemetry counters (labelled as demo telemetry), and live Leaflet civic impact map.
3. **Citizen Civic Portal (`/#/citizen`)** — Personalised dashboard with animated stat cards, severity/status map filters, complaint timelines, upvoting, and resolution verification.
4. **5-Step Guided Issue Wizard (`/#/report`)** — Category selection, description & photo upload, rule-based AI severity/department estimator, interactive map pin placement + GPS, and submission confirmation.
5. **Authority Command Centre (`/#/authority`)** — Recharts weekly trends, department SLA performance, citywide issue map, and searchable dispatch queue.
6. **Field Officer Portal (`/#/field`)** — Mobile-first task list with map navigation and completion submission (*Pending Citizen Verification*—never auto-closed).
7. **Civic AI Assistant** — Floating interactive assistant with suggested queries and clearly labelled demo fallback mode.

---

## Aurora Colour System

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Midnight Navy** | `#10152B` | Dark surfaces & command panels |
| **Deep Indigo** | `#28265F` | AI panels & gradients |
| **Electric Violet** | `#7957FF` | AI intelligence highlights |
| **Aurora Teal** | `#13C6B0` | Primary brand & civic actions |
| **Cyan Blue** | `#39BDF8` | Live telemetry & map indicators |
| **Coral** | `#FF756E` | Critical alerts |
| **Amber** | `#FFB547` | Warnings & pending actions |
| **Lime Green** | `#64D99A` | Verified resolutions |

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

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Motion & UI**: Framer Motion, Lucide React
- **Data & Maps**: Recharts, Leaflet
- **Routing**: React Router (`HashRouter`)

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Configured for automatic deployment to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to `main`.
