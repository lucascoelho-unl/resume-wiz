<p align="center">
  <img src="public/hero.png" alt="Resume Wiz — AI Resume Review" width="640" />
</p>

<h1 align="center">Resume Wiz</h1>

<p align="center">
  <strong>A multi-agent AI resume reviewer that critiques, rewrites, and validates your resume — so you don't have to guess what recruiters think.</strong>
</p>

<p align="center">
  <a href="#how-it-works">How it works</a> · <a href="#the-agents">The Agents</a> · <a href="#getting-started">Getting started</a> · <a href="#tech-stack">Tech stack</a>
</p>

---

## Why

Most resume tools give you a score and some generic tips. Resume Wiz goes further — it simulates the **actual pipeline** your resume travels through:

1. A recruiter skims it for 10 seconds.
2. A hiring manager looks for reasons to say no.
3. An ATS algorithm parses and keyword-matches it.
4. A copywriter rewrites the weak parts.
5. A QA reviewer validates the final result.

Five perspectives. One workflow. Real, actionable feedback.

---

## How it works

Upload a PDF resume (and optionally paste a job description), and the app runs a **fan-out / fan-in workflow** that orchestrates five specialized AI agents:

```mermaid
graph LR
    A["📄 Upload Resume"] --> B["Extract Text"]
    B --> C["Senior Recruiter"]
    B --> D["Hiring Manager"]
    B --> E["ATS Screener"]
    C & D & E --> F["Master Rewriter"]
    F --> G["Resume Validator"]
    G --> H["✅ Final Report"]

    style A fill:#FAF7F2,stroke:#C4362C,color:#1A1A1A
    style H fill:#FAF7F2,stroke:#C4362C,color:#1A1A1A
    style F fill:#FFF0EE,stroke:#C4362C,color:#1A1A1A
```

The three critic agents run **in parallel**, their feedback is compiled into a unified critique, and the rewriter uses it to produce improved resume sections. A final validator checks the output quality before presenting results.

---

## The Agents

| Agent | Role | What it does |
|---|---|---|
| 🔍 **Senior Recruiter** | Keyword & fit analysis | Scores your resume 0–100, flags the top 5 missing keywords, and spots red flags a recruiter would catch in a 10-second scan. |
| 👔 **Hiring Manager** | Impact & narrative critique | Identifies "skip zones" (sections you'd gloss over), points out responsibility-listing vs. achievement-showing, and evaluates if the top 20% hooks attention. |
| 🤖 **ATS Screener** | Algorithmic compatibility | Simulates enterprise ATS parsing (Workday, Greenhouse, Eightfold.ai), flags auto-rejection triggers, and suggests exact terminology swaps for better keyword matching. |
| ✍️ **Master Rewriter** | Copywriting | Takes the unified critique from all three reviewers and rewrites Experience/Projects sections using the Google XYZ formula — without fabricating metrics. |
| ✅ **Resume Validator** | Quality assurance | Final pass to check keyword coverage, flag remaining issues, and give a go/no-go verdict on submission readiness. |

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [Google AI API key](https://aistudio.google.com/apikey) (Gemini)

### Setup

```bash
# Clone the repo
git clone https://github.com/lucascoelho-unl/resume-wiz.git
cd resume-wiz

# Install dependencies
npm install

# Set your API key
echo 'GOOGLE_API_KEY=your_key_here' > .env

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and drop in a resume.

---

## Project structure

```
src/
├── app/
│   ├── actions.ts          # Server action: PDF → text extraction → workflow
│   ├── page.tsx            # Main upload UI
│   ├── layout.tsx          # Root layout with custom typography
│   └── globals.css         # Design tokens & editorial theme
├── components/
│   ├── header.tsx          # Sticky header with logo
│   ├── hero.tsx            # Page intro
│   ├── upload-zone.tsx     # Drag-and-drop PDF upload
│   ├── file-preview.tsx    # Uploaded file display
│   ├── verify-button.tsx   # Submit button with loading state
│   ├── feedback-panel.tsx  # Tabbed results display
│   ├── feedback-skeleton.tsx # Loading skeleton
│   ├── error-alert.tsx     # Error display
│   └── footer.tsx          # Page footer
├── mastra/
│   ├── index.ts            # Mastra instance config (agents, storage, observability)
│   ├── agents/
│   │   ├── senior-recruiter.ts
│   │   ├── hiring-manager.ts
│   │   ├── ats-screener.ts
│   │   ├── master-rewriter.ts
│   │   └── resume-validator.ts
│   └── workflows/
│       └── resume-analysis.ts  # Fan-out/fan-in orchestration
└── lib/
    └── utils.ts
```

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Server Actions) |
| AI Orchestration | [Mastra](https://mastra.ai/) (agents, workflows, structured output) |
| LLM | [Gemini 2.5 Flash](https://ai.google.dev/) (critics) + [Gemini 2.5 Pro](https://ai.google.dev/) (rewriter) |
| Storage | [LibSQL](https://turso.tech/) (local SQLite, Turso-ready) + [DuckDB](https://duckdb.org/) (observability) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) with custom editorial design system |
| Typography | [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) + [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) |

---

## License

MIT

