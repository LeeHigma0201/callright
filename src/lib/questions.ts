import { Question, Answers } from "./types";

// Helper to get number of visits
function getNumVisits(answers: Answers): number {
  const val = answers.num_visits as string;
  if (val === "4plus") return 4;
  return parseInt(val) || 0;
}

// Generate visit-specific questions for visit N (1-indexed)
function visitQuestions(n: number): Question[] {
  return [
    {
      id: `visit_${n}_who`,
      section: `Service Visit #${n}`,
      question: `Who came out on visit #${n}?`,
      type: "single",
      showIf: (a) => getNumVisits(a) >= n,
      options: [
        { label: "The owner", value: "owner" },
        { label: "A senior tech", value: "senior_tech" },
        { label: "A regular tech", value: "tech" },
        { label: "Not sure of their role", value: "unknown" },
      ],
    },
    {
      id: `visit_${n}_date`,
      section: `Service Visit #${n}`,
      question: `When was visit #${n}? (approximate is fine)`,
      type: "date",
      showIf: (a) => getNumVisits(a) >= n,
    },
    {
      id: `visit_${n}_what_done`,
      section: `Service Visit #${n}`,
      question: `What did they do on this visit? (select all that apply)`,
      type: "multi",
      showIf: (a) => getNumVisits(a) >= n,
      options: [
        { label: "Diagnosed a problem but didn't fix it", value: "diagnosed_only" },
        { label: "Replaced a part", value: "replaced_part" },
        { label: "Added or recharged refrigerant", value: "refrigerant" },
        { label: "Evacuated the system", value: "evacuated" },
        { label: "Checked pressures", value: "checked_pressures" },
        { label: "Patched or repaired a leak", value: "patched_leak" },
        { label: "Turned the system on and it worked", value: "turned_on" },
        { label: "Said everything looked fine", value: "looked_fine" },
        { label: "Other", value: "other" },
      ],
    },
    {
      id: `visit_${n}_what_said`,
      section: `Service Visit #${n}`,
      question: `Did they mention any specific problems? (select all that apply)`,
      type: "multi",
      showIf: (a) => getNumVisits(a) >= n,
      options: [
        { label: "Sticking piston / metering device", value: "stuck_piston" },
        { label: "Low or no refrigerant", value: "low_refrigerant" },
        { label: "Refrigerant leak", value: "leak" },
        { label: "Bad capacitor", value: "bad_cap" },
        { label: "Bad motor", value: "bad_motor" },
        { label: "Bad compressor", value: "bad_compressor" },
        { label: "Electrical issue", value: "electrical" },
        { label: "Dirty coils", value: "dirty_coils" },
        { label: "They didn't specify", value: "no_specify" },
        { label: "Other", value: "other" },
      ],
    },
    {
      id: `visit_${n}_working_after`,
      section: `Service Visit #${n}`,
      question: `Did the system work after they left?`,
      type: "single",
      showIf: (a) => getNumVisits(a) >= n,
      options: [
        { label: "Yes — fully working", value: "yes" },
        { label: "Partially — some things worked", value: "partial" },
        { label: "No — still broken", value: "no" },
        { label: "Worked briefly then stopped", value: "brief" },
      ],
    },
    {
      id: `visit_${n}_how_long_worked`,
      section: `Service Visit #${n}`,
      question: `How long did it work after they left?`,
      type: "single",
      showIf: (a) => {
        if (getNumVisits(a) < n) return false;
        const status = a[`visit_${n}_working_after`] as string;
        return status === "yes" || status === "brief" || status === "partial";
      },
      options: [
        { label: "A few hours", value: "hours" },
        { label: "About a day", value: "day" },
        { label: "2-3 days", value: "few_days" },
        { label: "About a week", value: "week" },
        { label: "More than a week", value: "over_week" },
      ],
    },
    {
      id: `visit_${n}_cost`,
      section: `Service Visit #${n}`,
      question: `How much did you pay for this visit?`,
      type: "single",
      showIf: (a) => getNumVisits(a) >= n,
      options: [
        { label: "No charge", value: "free" },
        { label: "Under $100", value: "under_100" },
        { label: "$100 - $300", value: "100_300" },
        { label: "$300 - $500", value: "300_500" },
        { label: "$500 - $1,000", value: "500_1000" },
        { label: "Over $1,000", value: "over_1000" },
      ],
    },
  ];
}

export const allQuestions: Question[] = [
  // Section 1: Current Problem
  {
    id: "current_issue",
    section: "Current Problem",
    question: "What's happening with your system right now?",
    type: "single",
    options: [
      { label: "AC not cooling", value: "no_cool" },
      { label: "Heat not working", value: "no_heat" },
      { label: "Neither heating nor cooling", value: "no_both" },
      { label: "System running but not reaching temperature", value: "underperform" },
    ],
  },
  {
    id: "how_long_broken",
    section: "Current Problem",
    question: "How long has it been like this?",
    type: "single",
    options: [
      { label: "Since today", value: "today" },
      { label: "1-2 days", value: "days" },
      { label: "3-7 days", value: "week" },
      { label: "More than a week", value: "over_week" },
    ],
  },
  {
    id: "outdoor_unit_status",
    section: "Current Problem",
    question: "What is the outdoor unit doing right now?",
    type: "single",
    options: [
      { label: "Running normally", value: "running" },
      { label: "Not running at all — completely silent", value: "dead" },
      { label: "Humming but fan not spinning", value: "humming" },
      { label: "Making unusual noises", value: "noisy" },
      { label: "Fan spins if I give it a push", value: "needs_push" },
      { label: "I'm not sure / can't check", value: "unknown" },
    ],
  },
  {
    id: "worked_before_service",
    section: "Current Problem",
    question: "Was your system working before the service call?",
    type: "single",
    options: [
      { label: "Yes — everything was working fine", value: "yes_fine" },
      { label: "Partially — had a different problem", value: "partial" },
      { label: "No — that's why I called them", value: "no_thats_why" },
    ],
  },

  // Section 2: Service History
  {
    id: "num_visits",
    section: "Service History",
    question: "How many times has the company come out for this issue?",
    type: "single",
    options: [
      { label: "Once", value: "1" },
      { label: "Twice", value: "2" },
      { label: "Three times", value: "3" },
      { label: "Four or more", value: "4plus" },
    ],
  },

  // Visit questions (up to 4 visits)
  ...visitQuestions(1),
  ...visitQuestions(2),
  ...visitQuestions(3),
  ...visitQuestions(4),

  // Section 3: Technical Details
  {
    id: "refrigerant_work",
    section: "Technical Details",
    question: "Was any refrigerant work done?",
    type: "single",
    options: [
      { label: "Full evacuation and recharge", value: "full_evac" },
      { label: "Just topped off / added refrigerant", value: "top_off" },
      { label: "No refrigerant work", value: "none" },
      { label: "Not sure", value: "unsure" },
    ],
  },
  {
    id: "filter_drier",
    section: "Technical Details",
    question: "After the evacuation, was a new filter drier installed?",
    type: "single",
    showIf: (a) => a.refrigerant_work === "full_evac",
    options: [
      { label: "Yes — I saw them install it", value: "yes_saw" },
      { label: "They said they did but I didn't see it", value: "said_yes" },
      { label: "No — they didn't install one", value: "no" },
      { label: "I'm not sure", value: "unsure" },
    ],
  },
  {
    id: "diagnosed_not_fixed",
    section: "Technical Details",
    question: "Did any tech diagnose a problem and then NOT fix it?",
    type: "single",
    options: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
      { label: "Not sure", value: "unsure" },
    ],
  },
  {
    id: "what_diagnosed_not_fixed",
    section: "Technical Details",
    question: "What was diagnosed but not fixed?",
    type: "multi",
    showIf: (a) => a.diagnosed_not_fixed === "yes",
    options: [
      { label: "Sticking piston / metering device", value: "stuck_piston" },
      { label: "Refrigerant leak", value: "leak" },
      { label: "Bad capacitor", value: "bad_cap" },
      { label: "Wiring issue", value: "wiring" },
      { label: "Compressor issue", value: "compressor" },
      { label: "Other / they told me verbally", value: "other" },
    ],
  },
  {
    id: "system_put_back_with_known_issue",
    section: "Technical Details",
    question: "Was the system turned on and left running despite this unresolved issue?",
    type: "single",
    showIf: (a) => a.diagnosed_not_fixed === "yes",
    options: [
      { label: "Yes — they turned it on and left", value: "yes" },
      { label: "No — they said not to run it", value: "no" },
      { label: "Not sure", value: "unsure" },
    ],
  },
  {
    id: "same_tech_all_visits",
    section: "Technical Details",
    question: "Was it the same person every visit?",
    type: "single",
    showIf: (a) => a.num_visits !== "1",
    options: [
      { label: "Yes — same person every time", value: "yes" },
      { label: "No — different people", value: "no" },
    ],
  },

  // Section 4: Company Response
  {
    id: "company_response",
    section: "Company Response",
    question: "When you contacted them about the current problem, what did they say?",
    type: "multi",
    options: [
      { label: "Said it's unrelated to their work", value: "unrelated" },
      { label: "Want to charge another service call fee", value: "new_charge" },
      { label: "Offered to come back for free", value: "free_callback" },
      { label: "Said these things just happen", value: "things_happen" },
      { label: "Blamed the equipment age", value: "blame_age" },
      { label: "Haven't responded", value: "no_response" },
      { label: "Want me to call instead of text", value: "wants_call" },
    ],
  },
  {
    id: "total_spent",
    section: "Company Response",
    question: "How much have you spent total with this company on this issue?",
    type: "single",
    options: [
      { label: "Under $200", value: "under_200" },
      { label: "$200 - $500", value: "200_500" },
      { label: "$500 - $1,000", value: "500_1000" },
      { label: "$1,000 - $2,000", value: "1000_2000" },
      { label: "Over $2,000", value: "over_2000" },
    ],
  },

  // Section 5: Documentation
  {
    id: "documentation",
    section: "Documentation",
    question: "What documentation do you have? (select all that apply)",
    type: "multi",
    options: [
      { label: "Text messages with the company", value: "texts" },
      { label: "Receipts or invoices", value: "receipts" },
      { label: "Written estimate or quote", value: "estimate" },
      { label: "Photos of the equipment", value: "photos" },
      { label: "Nothing — all verbal", value: "nothing" },
    ],
  },
];

// Get visible questions based on current answers
export function getVisibleQuestions(answers: Answers): Question[] {
  return allQuestions.filter((q) => {
    if (!q.showIf) return true;
    return q.showIf(answers);
  });
}
