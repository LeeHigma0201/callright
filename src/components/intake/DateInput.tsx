"use client";

interface DateInputProps {
  value: string;
  onChange: (val: string) => void;
}

export default function DateInput({ value, onChange }: DateInputProps) {
  return (
    <input
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-gray-200 text-charcoal text-base focus:border-navy focus:outline-none transition-colors bg-white"
    />
  );
}
