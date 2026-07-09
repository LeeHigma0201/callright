# CallRight

## Cortex Integration
This project is tracked in Jason's knowledge graph. Before major changes:
- `cortex_context("your task")` — returns cross-project context
- `cortex_log("product-callright", "what you did")` — log findings for the next agent

## What is this?
CallRight is a free guided intake tool that helps homeowners document and analyze HVAC service call issues. Part of the RightSuite product family by Jason Walls.

## Tech Stack
- Next.js 14+ (App Router) with TypeScript
- Tailwind CSS
- Deployed on Vercel

## Architecture
- Pure client-side — no database, no auth, no API calls
- All logic runs in the browser
- State managed with React useState/useReducer
- Question flow defined in src/lib/questions.ts with conditional logic
- Pattern detection in src/lib/patterns.ts
- Text scripts in src/lib/scripts.ts

## Key Design Decisions
- Mobile-first — most users will be on their phone
- One question per screen in the intake wizard
- Never makes legal claims or accusations
- Always frames issues as questions and industry standards
- Copy-paste ready text message scripts
- Printable timeline for documentation

## Brand
- Colors: Navy (#1a2744), Amber (#d4a843), Off-white (#f8f7f4)
- Tone: Trustworthy, empowering, professional
- "A RightSuite Product" in footer
- Link to evchargeright.com

## Commands
- `npm run dev` — local development
- `npm run build` — production build
- `vercel` — deploy

## Important
- NO sycophancy in copy — direct, honest language
- NO legal advice — only questions and industry standards
- Pattern flags use language like "may" and "consider asking"
- Always include the industryStandard reference for credibility
- Text scripts should be under 300 chars when possible
