import { Answers, TextScript, PatternFlag } from "./types";
import { DIAGNOSED_LABELS, DURATION_LABELS } from "./constants";

function getNumVisits(answers: Answers): number {
  const val = answers.num_visits as string;
  if (val === "4plus") return 4;
  return parseInt(val) || 0;
}

function getShortFailureDuration(answers: Answers): string {
  const n = getNumVisits(answers);
  for (let i = 1; i <= n; i++) {
    const status = answers[`visit_${i}_working_after`] as string;
    const duration = answers[`visit_${i}_how_long_worked`] as string;
    if ((status === "yes" || status === "brief" || status === "partial") && duration) {
      return DURATION_LABELS[duration] || duration;
    }
  }
  return "a short time";
}

function getDiagnosedIssues(answers: Answers): string {
  const issues = answers.what_diagnosed_not_fixed;
  if (Array.isArray(issues) && issues.length > 0) {
    return issues.map((v) => DIAGNOSED_LABELS[v] || v).join(" and ");
  }
  return "the previously diagnosed issue";
}

interface ScriptTemplate {
  triggeredBy: string;
  tacticalNote: string;
  generate: (answers: Answers) => string;
}

const scriptTemplates: ScriptTemplate[] = [
  {
    triggeredBy: "failure_after_service",
    tacticalNote:
      "This message establishes the timeline in writing. Their response will either confirm or dispute it. Either way, you have documentation.",
    generate: (a) => {
      const duration = getShortFailureDuration(a);
      return `Hi, this is regarding my recent service. Just want to confirm — your tech came out and got the system running. It worked for ${duration} and then stopped working again. Can you help me understand what might have happened?`;
    },
  },
  {
    triggeredBy: "known_issue_not_fixed",
    tacticalNote:
      "This asks a simple yes/no question about the previous diagnosis. Whatever they answer locks them in — either the issue was resolved (then what caused the failure?) or it wasn't (then why was the system put back in service?).",
    generate: (a) => {
      const issue = getDiagnosedIssues(a);
      return `Quick question — on your previous visit, your tech mentioned a ${issue}. Was that actually resolved, or was the system started up without addressing it? Just trying to understand what's going on with my system right now.`;
    },
  },
  {
    triggeredBy: "no_filter_drier",
    tacticalNote:
      "Filter drier installation after evacuation is standard practice. This question is designed to get a yes/no answer in writing. If they confirm there's no filter drier, that's a significant omission.",
    generate: () =>
      "One more question — is there currently a filter drier on my system? I know the system was evacuated and recharged and just want to make sure everything was done to standard.",
  },
  {
    triggeredBy: "charging_for_callback",
    tacticalNote:
      "This reframes the charge as unusual given the timeline, without being hostile. It puts the burden on them to justify why this isn't a callback.",
    generate: (a) => {
      const duration = getShortFailureDuration(a);
      return `I understand there's a service call fee, but the system was working when your tech left and failed ${duration} later. Most companies would treat that as a callback. Can you explain why this would be a new charge?`;
    },
  },
  {
    triggeredBy: "repeated_visits_unresolved",
    tacticalNote:
      "Requesting documentation of work performed is reasonable and puts the company on notice that you're tracking everything.",
    generate: (a) => {
      const n = getNumVisits(a);
      return `Can you send me a summary of what was done on each of the ${n} visits? I want to make sure I have accurate records of all the work performed and the diagnosis at each step.`;
    },
  },
  {
    triggeredBy: "contradicting_diagnosis",
    tacticalNote:
      "This highlights the logical inconsistency between their earlier diagnosis and their current claim. Calm but pointed.",
    generate: (a) => {
      const issue = getDiagnosedIssues(a);
      return `I'm trying to understand something — on your first visit, your tech diagnosed a ${issue}. Now you're saying the current problem is unrelated. Can you help me understand what you think caused the current failure?`;
    },
  },
  {
    triggeredBy: "avoiding_written_record",
    tacticalNote:
      "A polite but firm request to keep communication in writing. Completely reasonable and hard to argue against.",
    generate: () =>
      "I appreciate wanting to talk this through, but I'd prefer to keep our communication in writing for my records. Can you answer my questions via text or email?",
  },
  {
    triggeredBy: "high_head_pressure_chain",
    tacticalNote:
      "This connects the technical dots — restriction leads to high pressure leads to motor failure. Gets them to confirm whether the piston was actually fixed.",
    generate: () =>
      "Your tech identified a sticking piston. I've learned that a restricted metering device can cause high head pressure and burn out the condenser fan motor. Was the piston issue confirmed resolved before the system was put back in service?",
  },
  {
    triggeredBy: "company_denies_connection",
    tacticalNote:
      "Forces them to provide an alternative explanation. If they can't explain what caused the failure, the connection to their work becomes harder to deny.",
    generate: () =>
      "I hear you that you think the issues are separate. Can you walk me through what you believe caused the current failure, given that the system was working when your tech left?",
  },
];

export function generateScripts(answers: Answers, flags: PatternFlag[]): TextScript[] {
  const flagIds = new Set(flags.map((f) => f.id));
  return scriptTemplates
    .filter((t) => flagIds.has(t.triggeredBy))
    .map((t) => ({
      id: t.triggeredBy,
      triggeredBy: t.triggeredBy,
      tacticalNote: t.tacticalNote,
      message: t.generate(answers),
    }));
}
