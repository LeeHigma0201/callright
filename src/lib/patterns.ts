import { Answers, PatternFlag, PatternRule } from "./types";

function getNumVisits(answers: Answers): number {
  const val = answers.num_visits as string;
  if (val === "4plus") return 4;
  return parseInt(val) || 0;
}

function hasShortFailure(answers: Answers): boolean {
  const n = getNumVisits(answers);
  for (let i = 1; i <= n; i++) {
    const status = answers[`visit_${i}_working_after`] as string;
    const duration = answers[`visit_${i}_how_long_worked`] as string;
    if (
      (status === "yes" || status === "brief" || status === "partial") &&
      (duration === "hours" || duration === "day")
    ) {
      return true;
    }
  }
  return false;
}

function anyVisitDiagnosedOnly(answers: Answers): boolean {
  const n = getNumVisits(answers);
  for (let i = 1; i <= n; i++) {
    const done = answers[`visit_${i}_what_done`];
    if (Array.isArray(done) && done.includes("diagnosed_only")) {
      return true;
    }
  }
  return false;
}

const patternRules: PatternRule[] = [
  {
    id: "no_filter_drier",
    condition: (a) =>
      a.refrigerant_work === "full_evac" &&
      (a.filter_drier === "no" || a.filter_drier === "unsure" || a.filter_drier === "said_yes"),
    severity: "high",
    title: "Filter Drier May Be Missing After System Evacuation",
    explanation:
      "When an HVAC system is fully evacuated and recharged, industry standard practice includes installing a new filter drier. The filter drier removes moisture and debris from the refrigerant lines. Without one, moisture can cause acid buildup that damages components, and debris can restrict metering devices.",
    suggestedQuestion:
      "Can you confirm whether a new filter drier was installed when my system was evacuated and recharged? If not, can you explain why?",
    industryStandard:
      "EPA Section 608 guidelines and manufacturer specifications require proper system dehydration. ACCA Standard 5 recommends filter drier replacement any time a system is opened for service.",
  },
  {
    id: "known_issue_not_fixed",
    condition: (a) =>
      a.diagnosed_not_fixed === "yes" && a.system_put_back_with_known_issue === "yes",
    severity: "high",
    title: "System Returned to Service With Known Unresolved Issue",
    explanation:
      "A technician identified a problem but the system was put back into operation without addressing it. Running a system with a known restriction or malfunction can cause additional component failures due to the system operating outside its designed parameters.",
    suggestedQuestion:
      "Your technician identified an issue but the system was put back in service without fixing it. Was it confirmed that this issue would not affect other components?",
    industryStandard:
      "ACCA Standard 4 (Maintenance) and manufacturer guidelines require that known deficiencies be corrected or disclosed before returning equipment to service.",
  },
  {
    id: "failure_after_service",
    condition: (a) => hasShortFailure(a),
    severity: "high",
    title: "Component Failure Shortly After Service Visit",
    explanation:
      "A component failed within a short time after a service visit. While components can fail at any time, a failure this close to service work raises questions about whether the service work may have contributed to the conditions that caused the failure.",
    suggestedQuestion:
      "The system was working when your technician left and failed shortly after. Can you help me understand what might have changed between your tech leaving and the failure occurring?",
    industryStandard:
      "Most reputable HVAC companies offer a 30-day warranty on service work. Component failure within 24-48 hours of service typically warrants a no-charge callback to investigate.",
  },
  {
    id: "company_denies_connection",
    condition: (a) => {
      const resp = a.company_response;
      const hasUnrelated = Array.isArray(resp) ? resp.includes("unrelated") : resp === "unrelated";
      return hasUnrelated && (hasShortFailure(a) || (a.diagnosed_not_fixed === "yes" && a.system_put_back_with_known_issue === "yes"));
    },
    severity: "medium",
    title: "Company Claims Issues Are Unrelated",
    explanation:
      "The company is stating that the current problem is unrelated to their previous service work. However, based on your timeline, there appear to be connections worth exploring between the diagnosed issues, the service performed, and the subsequent failure.",
    suggestedQuestion:
      "I understand you believe these are separate issues. Can you walk me through what you think caused the current failure if it's not related to the previous work?",
    industryStandard: "N/A — this is a communication pattern, not a technical standard.",
  },
  {
    id: "avoiding_written_record",
    condition: (a) => {
      const resp = a.company_response;
      return Array.isArray(resp) ? resp.includes("wants_call") : resp === "wants_call";
    },
    severity: "info",
    title: "Company Prefers Phone Over Text Communication",
    explanation:
      "The company is asking you to call instead of text. While phone conversations can be useful, written communication (text or email) creates a record of what was discussed and agreed to. This documentation can be valuable if there is a dispute later.",
    suggestedQuestion:
      "I appreciate wanting to talk this through but I'd prefer to keep our communication in writing for my records. Can you answer my questions via text or email?",
    industryStandard: "N/A — documentation best practice.",
  },
  {
    id: "charging_for_callback",
    condition: (a) => {
      const resp = a.company_response;
      const hasNewCharge = Array.isArray(resp) ? resp.includes("new_charge") : resp === "new_charge";
      return hasNewCharge && hasShortFailure(a);
    },
    severity: "medium",
    title: "Additional Charge for Potentially Related Issue",
    explanation:
      "The company wants to charge a new service call fee for a problem that occurred shortly after their previous service work. Most reputable companies offer callback service at no charge when a new issue arises within a reasonable time after service.",
    suggestedQuestion:
      "The system was working when your tech left and failed shortly after. Most companies cover callbacks for issues that arise shortly after service. Can you explain why this would be a new charge rather than a callback?",
    industryStandard:
      "Industry practice for reputable HVAC contractors includes 30-day callback warranties on service work performed.",
  },
  {
    id: "repeated_visits_unresolved",
    condition: (a) => {
      const n = getNumVisits(a);
      const issue = a.current_issue as string;
      return n >= 2 && ["no_cool", "no_heat", "no_both"].includes(issue);
    },
    severity: "medium",
    title: "Multiple Service Visits Without Resolution",
    explanation:
      "The company has been out multiple times and the original issue is still not resolved. This pattern suggests the root cause may not have been properly identified or addressed.",
    suggestedQuestion:
      "You've been out multiple times now and the system still isn't working properly. Can you explain what the root cause is and what your plan is to fully resolve this?",
    industryStandard:
      "Repeated service visits for the same issue may be grounds for requesting a refund or reduced cost on previous visits that did not resolve the problem.",
  },
  {
    id: "contradicting_diagnosis",
    condition: (a) => {
      const resp = a.company_response;
      const hasUnrelated = Array.isArray(resp) ? resp.includes("unrelated") : resp === "unrelated";
      return a.diagnosed_not_fixed === "yes" && hasUnrelated;
    },
    severity: "high",
    title: "Company May Be Contradicting Their Own Diagnosis",
    explanation:
      "The company previously diagnosed a specific issue but is now saying the current problem is unrelated. If the originally diagnosed issue was never fully resolved, it may have contributed to the current failure.",
    suggestedQuestion:
      "On your first visit, your tech diagnosed an issue. Now you're saying the current problem is unrelated. If that diagnosed issue wasn't the cause, what was preventing the system from working properly on your first visit?",
    industryStandard: "N/A — logical consistency in diagnosis and service.",
  },
  {
    id: "high_head_pressure_chain",
    condition: (a) => {
      const diagnosed = a.what_diagnosed_not_fixed;
      const hasRestriction = Array.isArray(diagnosed) && diagnosed.includes("stuck_piston");
      const hasMotorFailure =
        a.outdoor_unit_status === "humming" ||
        a.outdoor_unit_status === "needs_push" ||
        a.outdoor_unit_status === "dead";
      return hasRestriction && hasMotorFailure;
    },
    severity: "high",
    title: "Possible Connection: Restricted Metering Device → Motor Failure",
    explanation:
      "A restricted or sticking metering device (piston) was identified by the technician. A restriction in the metering device causes the system to run with elevated head pressure, which increases amperage draw on the condenser fan motor and causes it to run hotter than designed. Over time — sometimes as quickly as 24-48 hours — this can lead to motor winding failure. The motor humming but not spinning is consistent with this type of failure.",
    suggestedQuestion:
      "Your tech identified a sticking piston/metering device. A restricted metering device causes high head pressure, which increases the workload on the condenser fan motor. Was the piston issue confirmed resolved before the system was put back in service?",
    industryStandard:
      "HVAC manufacturers' troubleshooting guides list high head pressure as a leading cause of condenser fan motor failure. Systems should not be returned to service with known restrictions in the refrigerant circuit.",
  },
  {
    id: "diagnosed_not_repaired_on_visit",
    condition: (a) => anyVisitDiagnosedOnly(a),
    severity: "medium",
    title: "Issue Diagnosed on a Visit But Not Repaired",
    explanation:
      "On at least one visit, the technician identified a problem but did not fix it during that visit. While some repairs require ordering parts or scheduling follow-up work, an unresolved diagnosis should be clearly communicated and addressed promptly.",
    suggestedQuestion:
      "On one of your visits, a problem was identified but not repaired. Can you confirm what the plan was to address it and when it was resolved?",
    industryStandard:
      "ACCA Standard 4 recommends that identified deficiencies be documented and communicated to the customer with a clear remediation plan.",
  },
];

export function detectPatterns(answers: Answers): PatternFlag[] {
  return patternRules
    .filter((rule) => rule.condition(answers))
    .map(({ condition: _, ...flag }) => flag);
}
