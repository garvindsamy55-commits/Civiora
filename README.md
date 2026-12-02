# CIVIORA AI — Aurora Intelligence

> **Your City. Your Voice. Intelligent Action. Real Impact.**  
> An AI-powered civic intelligence and urban problem-resolution platform built with React, TypeScript, Tailwind CSS, Framer Motion, Recharts, and Leaflet.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-13C6B0?style=for-the-badge)](https://garvindsamy55-commits.github.io/civiora-ai-3.0/)
[![React](https://img.shields.io/badge/React-19-39BDF8?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-7957FF?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-13C6B0?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

---

## Live Demo

- **GitHub Pages**: https://garvindsamy55-commits.github.io/civiora-ai-3.0/
- **Repository**: https://github.com/garvindsamy55-commits/civiora-ai-3.0

---

## Screenshots

> Add your captured screenshots to `docs/screenshots/` to display them here:

| Login & Role Access | Landing Page (Aurora Hero) | Authority Command Centre |
| :---: | :---: | :---: |
| ![Login Page](docs/screenshots/login.png) | ![Landing Page](docs/screenshots/landing.png) | ![Authority Command Centre](docs/screenshots/command-centre.png) |

---

## Key Features

- **Role-Based Authentication (`/`)**: Split-screen sign-in & registration supporting **Citizen**, **Municipal Authority**, **Field Officer**, and **System Administrator** roles.
- **Aurora Landing Page (`/#/home`)**: Interactive Smart City Grid hero, animated telemetry counters, workflow breakdown, and live Leaflet civic impact map.
- **Citizen Civic Portal (`/#/citizen`)**: Personalised dashboard with animated stat cards, interactive map with severity/status filters, complaint timelines, upvoting, and citizen resolution verification.
- **5-Step Guided Issue Wizard (`/#/report`)**: Category selection, description & photo upload, rule-based AI triage estimator, interactive map pin placement + GPS, and submission confirmation.
- **Authority Command Centre (`/#/authority`)**: Smart-city control room featuring Recharts weekly trends, department SLA performance, geospatial distribution, and a searchable dispatch queue.
- **Field Officer Portal (`/#/field`)**: Mobile-first task list with map navigation, resolution notes, and completion submission (marked as *Pending Citizen Verification*, never auto-closed).
- **Civic AI Assistant**: Floating interactive assistant with suggested queries and clearly labelled demo fallback mode.
- **Dark & Light Themes**: Full theme switching between Midnight Navy command-centre dark mode and Ice White light mode.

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

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

---

## Deployment

This project is configured for automatic deployment to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to `main`.
