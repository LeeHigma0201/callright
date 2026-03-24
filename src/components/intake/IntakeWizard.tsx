"use client";

import { useState, useCallback, useEffect } from "react";
import { Answers } from "@/lib/types";
import { getVisibleQuestions } from "@/lib/questions";
import QuestionCard from "./QuestionCard";
import ProgressBar from "./ProgressBar";

interface IntakeWizardProps {
  onComplete: (answers: Answers) => void;
}

export default function IntakeWizard({ onComplete }: IntakeWizardProps) {
  const [answers, setAnswers] = useState<Answers>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleQuestions = getVisibleQuestions(answers);
  const currentQuestion = visibleQuestions[currentIndex];

  // Auto-advance for single-select questions
  const [shouldAutoAdvance, setShouldAutoAdvance] = useState(false);

  const handleAnswer = useCallback(
    (questionId: string, value: string | string[]) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
      if (currentQuestion?.type === "single") {
        setShouldAutoAdvance(true);
      }
    },
    [currentQuestion]
  );

  useEffect(() => {
    if (shouldAutoAdvance) {
      setShouldAutoAdvance(false);
      const timer = setTimeout(() => {
        const visible = getVisibleQuestions(answers);
        if (currentIndex < visible.length - 1) {
          setCurrentIndex(currentIndex + 1);
        } else {
          onComplete(answers);
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [shouldAutoAdvance, answers, currentIndex, onComplete]);

  const handleNext = () => {
    if (currentIndex < visibleQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete(answers);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-8">
        <ProgressBar
          current={currentIndex + 1}
          total={visibleQuestions.length}
          section={currentQuestion.section}
        />
      </div>

      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        answers={answers}
        onAnswer={handleAnswer}
        onNext={handleNext}
        onBack={handleBack}
        isFirst={currentIndex === 0}
      />
    </div>
  );
}
