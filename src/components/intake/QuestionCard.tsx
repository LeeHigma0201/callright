"use client";

import { Question, Answers } from "@/lib/types";
import OptionButton from "./OptionButton";
import DateInput from "./DateInput";
import Button from "../ui/Button";

interface QuestionCardProps {
  question: Question;
  answers: Answers;
  onAnswer: (questionId: string, value: string | string[]) => void;
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
}

export default function QuestionCard({
  question,
  answers,
  onAnswer,
  onNext,
  onBack,
  isFirst,
}: QuestionCardProps) {
  const currentValue = answers[question.id];

  const handleSingleSelect = (value: string) => {
    onAnswer(question.id, value);
  };

  const handleMultiSelect = (value: string) => {
    const current = (currentValue as string[]) || [];
    if (current.includes(value)) {
      onAnswer(
        question.id,
        current.filter((v) => v !== value)
      );
    } else {
      onAnswer(question.id, [...current, value]);
    }
  };

  const handleDateChange = (value: string) => {
    onAnswer(question.id, value);
  };

  const canProceed = () => {
    if (question.type === "multi") {
      return Array.isArray(currentValue) && currentValue.length > 0;
    }
    if (question.type === "date") {
      return typeof currentValue === "string" && currentValue.length > 0;
    }
    return currentValue !== undefined && currentValue !== "";
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-xl font-bold text-navy leading-snug">{question.question}</h2>

      {question.type === "single" && question.options && (
        <div className="space-y-3">
          {question.options.map((opt) => (
            <OptionButton
              key={opt.value}
              label={opt.label}
              selected={currentValue === opt.value}
              onClick={() => handleSingleSelect(opt.value)}
            />
          ))}
        </div>
      )}

      {question.type === "multi" && question.options && (
        <div className="space-y-3">
          {question.options.map((opt) => (
            <OptionButton
              key={opt.value}
              label={opt.label}
              selected={Array.isArray(currentValue) && currentValue.includes(opt.value)}
              onClick={() => handleMultiSelect(opt.value)}
              multi
            />
          ))}
          <p className="text-sm text-muted">Select all that apply</p>
        </div>
      )}

      {question.type === "date" && (
        <DateInput value={(currentValue as string) || ""} onChange={handleDateChange} />
      )}

      <div className="flex gap-3 pt-2">
        {!isFirst && (
          <Button variant="ghost" onClick={onBack} size="lg">
            Back
          </Button>
        )}
        <Button
          variant={question.type === "single" ? "secondary" : "primary"}
          onClick={onNext}
          disabled={!canProceed()}
          fullWidth
          size="lg"
        >
          {question.type === "single" ? "Next" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
