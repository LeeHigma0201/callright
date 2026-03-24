"use client";

import { useState } from "react";
import { TextScript } from "@/lib/types";
import Card from "../ui/Card";

interface TextScriptsProps {
  scripts: TextScript[];
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
        copied
          ? "bg-success text-white"
          : "bg-navy text-white hover:bg-navy-light"
      }`}
    >
      {copied ? "Copied!" : "Copy Text"}
    </button>
  );
}

export default function TextScripts({ scripts }: TextScriptsProps) {
  if (scripts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-navy">Text Message Scripts</h3>
        <p className="text-sm text-muted mt-1">
          Copy and send these to your HVAC company. Each one is designed to get specific facts confirmed in writing.
        </p>
      </div>

      <div className="space-y-4">
        {scripts.map((script, i) => (
          <Card key={script.id} padding="md">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-xs font-medium text-muted uppercase tracking-wide">
                  Message {i + 1}
                </span>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <p className="text-charcoal text-sm leading-relaxed whitespace-pre-wrap">
                  {script.message}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <p className="text-xs text-muted italic">
                    <span className="font-semibold not-italic text-navy">Strategy: </span>
                    {script.tacticalNote}
                  </p>
                </div>
                <CopyButton text={script.message} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
