"use client";

import React from "react";
import { Sparkles, Loader2 } from "lucide-react";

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
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2 text-[var(--accent-primary)] font-semibold">
            <span>&gt;_</span>
            <label htmlFor="project-idea" className="uppercase tracking-wider">
              INPUT_PROJECT_SCOPE
            </label>
          </div>
          <span className="text-[var(--text-dim)] hidden sm:inline">
            PRESS [ENTER ↵] TO EXECUTE
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="project-idea"
            type="text"
            value={value}
            disabled={loading}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Describe your ML project idea (e.g. 'Predict customer churn using telco data')..."
            className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded text-[var(--text-primary)] font-mono text-sm placeholder:[var(--text-dim)] focus:outline-none focus:border-[var(--accent-primary)] transition-all disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-[var(--accent-primary)] hover:brightness-110 text-[var(--bg-base)] font-bold text-sm font-sans rounded transition-all flex items-center justify-center min-w-[170px] disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--bg-base)]" />
                Executing...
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

      {/* Preset Templates */}
      <div className="pt-3 border-t border-[var(--border-subtle)]/60 flex flex-col sm:flex-row sm:items-center gap-3">
        <span className="text-xs font-mono text-[var(--text-dim)] uppercase tracking-wider flex-shrink-0">
          PRESET TEMPLATES:
        </span>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((label) => (
            <button
              key={label}
              type="button"
              disabled={loading}
              onClick={() => handleChipClick(label)}
              className="px-3 py-1.5 bg-[var(--bg-base)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              <span className="text-[var(--accent-primary)] font-semibold">#</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
