"use client";

import { useState } from "react";
import { Answers } from "@/lib/types";
import IntakeWizard from "@/components/intake/IntakeWizard";
import ResultsView from "@/components/results/ResultsView";

export default function AssessPage() {
  const [stage, setStage] = useState<"intake" | "results">("intake");
  const [answers, setAnswers] = useState<Answers>({});

  const handleComplete = (finalAnswers: Answers) => {
    setAnswers(finalAnswers);
    setStage("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartOver = () => {
    setAnswers({});
    setStage("intake");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="py-8 px-4">
      {stage === "intake" && <IntakeWizard onComplete={handleComplete} />}
      {stage === "results" && (
        <ResultsView answers={answers} onStartOver={handleStartOver} />
      )}
    </div>
  );
}
