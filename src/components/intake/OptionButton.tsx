"use client";

interface OptionButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  multi?: boolean;
}

export default function OptionButton({ label, selected, onClick, multi = false }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full min-h-[48px] px-4 py-3 text-left rounded-xl border-2 transition-all duration-200 cursor-pointer text-base
        ${
          selected
            ? "border-navy bg-navy/5 text-navy font-medium"
            : "border-gray-200 text-charcoal hover:border-navy/30 hover:bg-gray-50"
        }
      `}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex-shrink-0 w-5 h-5 rounded-${multi ? "md" : "full"} border-2 flex items-center justify-center transition-all
            ${selected ? "border-navy bg-navy" : "border-gray-300"}
          `}
        >
          {selected && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <span>{label}</span>
      </div>
    </button>
  );
}
