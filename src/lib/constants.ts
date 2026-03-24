export const ISSUE_LABELS: Record<string, string> = {
  no_cool: "AC not cooling",
  no_heat: "Heat not working",
  no_both: "Neither heating nor cooling",
  underperform: "System underperforming",
};

export const OUTDOOR_LABELS: Record<string, string> = {
  running: "Running normally",
  dead: "Not running — completely silent",
  humming: "Humming but fan not spinning",
  noisy: "Making unusual noises",
  needs_push: "Fan spins only with manual push",
  unknown: "Unknown / can't check",
};

export const WHO_LABELS: Record<string, string> = {
  owner: "Owner",
  senior_tech: "Senior Tech",
  tech: "Tech",
  unknown: "Unknown role",
};

export const WORK_LABELS: Record<string, string> = {
  diagnosed_only: "Diagnosed but didn't fix",
  replaced_part: "Replaced a part",
  refrigerant: "Added/recharged refrigerant",
  evacuated: "Evacuated the system",
  checked_pressures: "Checked pressures",
  patched_leak: "Patched/repaired a leak",
  turned_on: "Turned system on — it worked",
  looked_fine: "Said everything looked fine",
  other: "Other",
};

export const PROBLEM_LABELS: Record<string, string> = {
  stuck_piston: "Sticking piston / metering device",
  low_refrigerant: "Low or no refrigerant",
  leak: "Refrigerant leak",
  bad_cap: "Bad capacitor",
  bad_motor: "Bad motor",
  bad_compressor: "Bad compressor",
  electrical: "Electrical issue",
  dirty_coils: "Dirty coils",
  no_specify: "Didn't specify",
  other: "Other",
};

export const COST_LABELS: Record<string, string> = {
  free: "No charge",
  under_100: "Under $100",
  "100_300": "$100–$300",
  "300_500": "$300–$500",
  "500_1000": "$500–$1,000",
  over_1000: "Over $1,000",
};

export const DURATION_LABELS: Record<string, string> = {
  hours: "A few hours",
  day: "About a day",
  few_days: "2–3 days",
  week: "About a week",
  over_week: "More than a week",
};

export const TOTAL_LABELS: Record<string, string> = {
  under_200: "Under $200",
  "200_500": "$200–$500",
  "500_1000": "$500–$1,000",
  "1000_2000": "$1,000–$2,000",
  over_2000: "Over $2,000",
};

export const DIAGNOSED_LABELS: Record<string, string> = {
  stuck_piston: "sticking piston/metering device",
  leak: "refrigerant leak",
  bad_cap: "bad capacitor",
  wiring: "wiring issue",
  compressor: "compressor issue",
  other: "unspecified issue",
};
