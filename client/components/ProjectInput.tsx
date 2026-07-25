"use client";

import React from "react";
import { Terminal, Sparkles, Loader2 } from "lucide-react";

interface ProjectInputProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: (ideaToUse?: string) => void;
  loading: boolean;
}

const EXAMPLES = [
  "Customer Churn Prediction",
  "House Price Prediction",
  "Sentiment Analysis",
  "Image Classification",
];

export const ProjectInput: React.FC<ProjectInputProps> = ({
  value,
  onChange,
  onSubmit,
  loading,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleChipClick = (example: string) => {
    onChange(example);
    onSubmit(example);
  };

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4 shadow-none">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="project-idea"
            className="text-xs font-mono font-medium tracking-widest text-[var(--accent-primary)] uppercase flex items-center gap-2"
          >
            <Terminal className="w-3.5 h-3.5" />
            &gt; INPUT_PROJECT_SCOPE
          </label>
          <span className="text-[11px] font-mono text-[var(--text-dim)] hidden sm:inline">
            PRESS [ENTER ↵] TO EXECUTE
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              id="project-idea"
              type="text"
              value={value}
              disabled={loading}
              onChange={(e) => onChange(e.target.value)}
              placeholder="> enter ml project prompt, e.g. 'Predict customer churn using telco data'..."
              className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] font-mono text-xs sm:text-sm placeholder:[var(--text-dim)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] focus:shadow-[0_0_12px_rgba(94,234,212,0.2)] transition-all disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3 bg-[var(--accent-primary)] hover:brightness-110 text-[var(--bg-base)] font-semibold text-xs sm:text-sm rounded-md transition-all flex items-center justify-center min-w-[170px] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2 font-mono">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--bg-base)]" />
                SYNTHESIZING...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Generate Scope
              </span>
            )}
          </button>
        </div>
      </form>

      {/* Preset Example Chips */}
      <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center gap-2.5">
        <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase tracking-wider flex-shrink-0">
          PRESET TEMPLATES:
        </span>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((label) => (
            <button
              key={label}
              type="button"
              disabled={loading}
              onClick={() => handleChipClick(label)}
              className="px-2.5 py-1 bg-[var(--bg-base)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--accent-primary)] rounded transition-all disabled:opacity-50"
            >
              # {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
