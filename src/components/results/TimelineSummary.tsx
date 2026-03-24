"use client";

import { TimelineEntry } from "@/lib/types";
import Card from "../ui/Card";

interface TimelineSummaryProps {
  entries: TimelineEntry[];
  totalSpent: string;
}

export default function TimelineSummary({ entries, totalSpent }: TimelineSummaryProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-navy">Timeline of Events</h3>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-200" />

        <div className="space-y-4">
          {entries.map((entry, i) => (
            <div key={i} className="relative pl-10">
              {/* Dot */}
              <div
                className={`absolute left-2.5 top-2 w-3 h-3 rounded-full border-2 ${
                  entry.status === "current"
                    ? "bg-warning border-warning"
                    : "bg-white border-navy"
                }`}
              />

              <Card padding="sm">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <p className="text-sm font-medium text-muted">{entry.date}</p>
                  {entry.cost && (
                    <span className="text-sm font-semibold text-navy whitespace-nowrap">
                      {entry.cost}
                    </span>
                  )}
                </div>
                <p className="font-bold text-charcoal mb-2">{entry.title}</p>
                <ul className="space-y-1">
                  {entry.details.map((detail, j) => (
                    <li key={j} className="text-sm text-muted flex gap-2">
                      <span className="text-navy/50 mt-0.5 flex-shrink-0">&bull;</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {totalSpent && (
        <div className="bg-navy/5 rounded-xl p-4 text-center">
          <p className="text-sm text-muted">Total Spent</p>
          <p className="text-xl font-bold text-navy">{totalSpent}</p>
        </div>
      )}
    </div>
  );
}
