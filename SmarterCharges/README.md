# SmarterCharges Analytics Dashboard

A two-page analytics dashboard for SmarterCharges, a healthcare revenue integrity product. This dashboard helps health system executives (VP/CFO level) understand the performance of their outpatient charge capture program.

## Overview

This is a **concept prototype** designed to gather feedback. The grayscale/black-and-white treatment deliberately signals this is not final UI.

### Pages

1. **Impact** — "What did we win?"
   - Revenue captured, findings agreed, and program performance
   - Three key metric groups:
     - Coverage & Throughput: Volume of recommendations surfaced and reviewed
     - Conversion & Effectiveness: Conversion rates and agreed recommendations
     - Value & Impact: Estimated revenue generated from agreed recommendations

2. **Opportunity** — "What's left on the table, and why?"
   - Pipeline health, backlog status, and where findings are stalling
   - Two key metric groups:
     - Workload Management: Backlog and review rates
     - Client Action Loop: Closed recommendations and outcomes

### Features

- **All Time KPI Strip**: Key metrics displayed at the top of each page
- **Filter Bar**: Specialty, Use Case, Service Date, Date of Last Review, Facility, Date Group, Lookback Period, Review Team
- **Monthly Trend Charts**: Labeled bar charts, line charts, multi-line charts, and stacked bars
- **Responsive Design**: Adapts to different screen sizes
- **Sample Data**: Illustrative data for a mid-size health system (Jan–Jun 2026)

## Files

- `SmarterCharges Dashboard.html` — Main HTML file (recommended starting point)
- `SmarterCharges Dashboard (standalone).html` — Standalone version with all code inlined
- `styles.css` — All styling and design tokens
- `data.js` — Sample data module
- `app.jsx` — Main React application shell
- `page-impact.jsx` — Impact page component
- `page-opportunity.jsx` — Opportunity page component
- `ui2.jsx` — KPI strip, filter bar, and panel components
- `charts2.jsx` — Chart components (labeled bars, lines, multi-line, stacked bars)
- `cards.jsx` — Legacy card components
- `charts.jsx` — Legacy chart components
- `tweaks-panel.jsx` — Design tweaks panel for customization

## Running the Dashboard

Open `SmarterCharges Dashboard.html` in a web browser. The dashboard uses:
- React 18.3.1 (loaded via CDN)
- Babel Standalone (for JSX transpilation)
- Public Sans font (Google Fonts)

No build step or server required — just open the HTML file directly.

## Design Notes

- **Grayscale concept**: The neutral color scheme signals this is a concept for feedback, not final production UI
- **Sample data**: All numbers are illustrative — not real production data
- **Metric definitions**: The metric names and groupings are meant to be pressure-tested with customers
- **Future iterations**: Team Performance and Individual Performance pages are planned for future releases

## Source

This design was created using Claude Design and exported as a handoff bundle for implementation.

Date: June 2, 2026
