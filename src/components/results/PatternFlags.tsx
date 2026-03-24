"use client";

import { PatternFlag } from "@/lib/types";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

interface PatternFlagsProps {
  flags: PatternFlag[];
}

export default function PatternFlags({ flags }: PatternFlagsProps) {
  if (flags.length === 0) {
    return (
      <Card>
        <p className="text-muted text-center">
          No concerning patterns detected based on your answers. This is a good sign.
        </p>
      </Card>
    );
  }

  const severityOrder = { high: 0, medium: 1, info: 2 };
  const sorted = [...flags].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  const severityLabels = {
    high: "High Concern",
    medium: "Worth Noting",
    info: "FYI",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-navy">Pattern Flags</h3>
        <span className="text-sm text-muted">{flags.length} found</span>
      </div>

      <div className="space-y-4">
        {sorted.map((flag) => (
          <Card key={flag.id} padding="md">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-bold text-charcoal leading-snug">{flag.title}</h4>
                <Badge severity={flag.severity}>{severityLabels[flag.severity]}</Badge>
              </div>

              <p className="text-sm text-muted leading-relaxed">{flag.explanation}</p>

              <div className="bg-amber/10 border border-amber/20 rounded-lg p-3">
                <p className="text-xs font-semibold text-amber uppercase tracking-wide mb-1">
                  Consider Asking
                </p>
                <p className="text-sm text-charcoal italic">&ldquo;{flag.suggestedQuestion}&rdquo;</p>
              </div>

              {flag.industryStandard !== "N/A — this is a communication pattern, not a technical standard." &&
                flag.industryStandard !== "N/A — documentation best practice." &&
                flag.industryStandard !== "N/A — logical consistency in diagnosis and service." && (
                  <div className="bg-navy/5 rounded-lg p-3">
                    <p className="text-xs font-semibold text-navy uppercase tracking-wide mb-1">
                      Industry Standard
                    </p>
                    <p className="text-xs text-muted">{flag.industryStandard}</p>
                  </div>
                )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
