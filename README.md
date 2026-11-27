# IIIT Bhagalpur — Department of Computer Science & Engineering

Official frontend portal for the Department of Computer Science & Engineering (CSE) at the Indian Institute of Information Technology, Bhagalpur.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Unified editorial CSS (`#20202b` night, `#f2b51d` gold, `#f7f5f0` paper) + Tailwind CSS utilities
- **Icons:** `lucide-react`
- **Data:** Structured local JSON datasets under `src/data/` and local images under `public/images/`

## Portal Routes & Features
- **`/` (`src/app/page.tsx`):** Department overview, institute & HoD messages, direct links to official `iiitbh.ac.in` syllabus pages (B.Tech, M.Tech, Ph.D.), interactive batch cohort chart, searchable CSE placement highlights, and interactive 7-lab explorer.
- **`/research` (`src/app/research/page.tsx`):** Interactive research tracks linked to matching CSE faculty, filterable projects, and searchable publications with citation copy.
- **`/faculty` (`src/app/faculty/page.tsx`):** Searchable and topic-filterable directory of regular and guest faculty with detail modal, email copy, and CV links.
- **`/events` (`src/app/events/page.tsx`):** Featured programme spotlight with category filters, search, and expandable event details.
- **`/notices` (`src/app/notices/page.tsx`):** Unified searchable notice board with category filters and pinned/important toggle.
- **`/achievements` (`src/app/achievements/page.tsx`):** Filterable departmental milestones and research activity cards.

## Local Setup
1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)
4. Typecheck & lint: `npx tsc --noEmit` and `npm run lint`

*Maintained by: Shubham Kumar, B.Tech CSE (2023–2027)*
