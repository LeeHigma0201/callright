export type QuestionType = "single" | "multi" | "date" | "text";

export interface QuestionOption {
  label: string;
  value: string;
}

export interface Question {
  id: string;
  section: string;
  question: string;
  type: QuestionType;
  options?: QuestionOption[];
  showIf?: (answers: Answers) => boolean;
  placeholder?: string;
}

export type Answers = Record<string, string | string[]>;

export type Severity = "high" | "medium" | "info";

export interface PatternFlag {
  id: string;
  severity: Severity;
  title: string;
  explanation: string;
  suggestedQuestion: string;
  industryStandard: string;
}

export interface PatternRule {
  id: string;
  severity: Severity;
  title: string;
  explanation: string;
  suggestedQuestion: string;
  industryStandard: string;
  condition: (answers: Answers) => boolean;
}

export interface TextScript {
  id: string;
  triggeredBy: string;
  tacticalNote: string;
  message: string;
}

export interface TimelineEntry {
  date: string;
  title: string;
  details: string[];
  cost?: string;
  status?: string;
}
