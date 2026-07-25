import React from "react";
import { Recommendation } from "@/types/recommendation";

interface PreprocessingTabProps {
  recommendation: Recommendation;
}

export const PreprocessingTab: React.FC<PreprocessingTabProps> = ({
  recommendation,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Preprocessing Steps */}
      <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
        <h3 className="text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-3">
          Preprocessing pipeline
        </h3>
        <ul className="space-y-2.5">
          {recommendation.preprocessingSteps.map((step, idx) => (
            <li
              key={idx}
              className="text-xs font-sans text-[var(--text-muted)] flex items-start gap-2.5 bg-[var(--bg-surface)] p-3 rounded border border-[var(--border-subtle)]/60"
            >
              <span className="text-[var(--text-dim)] font-mono text-[11px]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Feature Engineering Ideas */}
      <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
        <h3 className="text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-3">
          Feature engineering concepts
        </h3>
        <ul className="space-y-2.5">
          {recommendation.featureEngineeringIdeas.map((idea, idx) => (
            <li
              key={idx}
              className="text-xs font-sans text-[var(--text-muted)] flex items-start gap-2.5 bg-[var(--bg-surface)] p-3 rounded border border-[var(--border-subtle)]/60"
            >
              <span className="text-[var(--text-dim)] font-mono text-[11px]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{idea}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
