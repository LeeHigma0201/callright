"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  section: string;
}

export default function ProgressBar({ current, total, section }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="text-muted font-medium">{section}</span>
        <span className="text-muted">
          {current} of {total}
        </span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-amber rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
