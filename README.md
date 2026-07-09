# Launch Intelligence Dashboard

> A Bob-generated React dashboard for IBM Watsonx Challenge — turning launch-planning spreadsheet data into a governed, searchable launch intelligence experience.

---

## Setup & Run

**Requirements:** Node.js 18+ and npm.

```bash
cd launch-intelligence-dashboard
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## Data Source

This dashboard is powered by real extracted launch data from:

**`Launch & Land - Announcement Exec 1-Pager.xlsx`**

Each record was extracted from a dedicated sheet in the workbook and written to:

```
src/data/launch_dashboard_data.json
```

Fields include `productName`, `launchType`, `tier`, `announcementDate`, `nfiOrNpi`, `targetQuarter`, `portfolio`, `date`, `description`, `sourceSheet`, `sourceTimingText`, and `extractionNotes` (containing NFI/NPI reasoning, tier reasoning, and portfolio inference notes).

All values are preserved exactly as extracted — including `Unknown`, `TBD`, and blank fields. Records with missing or unclear data are surfaced in the **Data Quality / Follow-ups** section.

---

## Project Structure

```
launch-intelligence-dashboard/
├── src/
│   ├── data/
│   │   └── launch_dashboard_data.json   ← Real extracted data from the xlsx workbook
│   ├── types/
│   │   └── launch.ts                    ← TypeScript types & filter state
│   ├── utils/
│   │   └── launchUtils.ts               ← Filtering, grouping, KPIs, data quality
│   ├── components/
│   │   ├── SummaryCard.tsx
│   │   ├── FilterBar.tsx
│   │   ├── LaunchTable.tsx
│   │   ├── LaunchDetailModal.tsx
│   │   ├── ChartCard.tsx
│   │   ├── Charts.tsx
│   │   └── DataQualityPanel.tsx
│   ├── App.tsx                          ← Main layout + state management
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

---

## Replacing or updating the data

Drop your updated file at:

```
src/data/launch_dashboard_data.json
```

Each record must follow this shape (all fields optional except the core nine):

```ts
{
  productName: string;
  launchType: string;
  tier: string;
  announcementDate: string;
  nfiOrNpi: string;         // "NFI", "NPI", or "Unknown"
  targetQuarter: string;    // e.g. "Q2 2026" or "TBD"
  portfolio: string;
  date: string;
  description: string;
  sourceSheet?: string;         // sheet name from workbook
  sourceTimingText?: string;    // raw timing text from sheet
  extractionNotes?: {
    nfiNpiReason: string;
    tierReason: string;
    portfolioNote: string;
  };
}
```

Missing or `"Unknown"` / `"TBD"` / `"Unspecified / inferred"` values are preserved and surfaced in the **Data Quality / Follow-ups** section — they are never removed or substituted.

---

## Dashboard Sections

| Section | Description |
|---|---|
| **Header** | Title, subtitle, source attribution |
| **Summary Cards** | KPIs: total, NPI, NFI, unknown, Tier 1, TBD dates |
| **Filters** | Portfolio, quarter, NFI/NPI, tier, launch type + full-text search |
| **Charts** | Launches by quarter, NFI/NPI donut, tier bar, portfolio horizontal bar |
| **Launch Table** | Sortable table; click any row to open detail panel |
| **Detail Panel** | Full record view including timing notes, extraction notes, source sheet |
| **Data Quality** | Expandable follow-up tracker for missing/TBD/inferred fields |

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **Recharts** (charts)
- **No backend** — fully static, runs entirely in-browser

---

## Watsonx Challenge Story

This dashboard demonstrates how **IBM Bob** can turn scattered launch-planning spreadsheet data into a governed, searchable launch intelligence experience. Instead of manually reviewing multiple announcement tabs, PMM and leadership teams can quickly understand what is launching, when it is launching, how launches are tiered, and whether each launch is categorized as an NFI or NPI.

The workflow shows Bob acting as an AI-powered development partner that plans, executes, validates, and governs a multi-step SDLC task: transforming semi-structured business data into a usable internal application.
