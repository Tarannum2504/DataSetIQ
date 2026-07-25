import React from "react";
import { Recommendation } from "@/types/recommendation";
import { Wrench, Sparkles } from "lucide-react";

interface PreprocessingTabProps {
  recommendation: Recommendation;
}

export const PreprocessingTab: React.FC<PreprocessingTabProps> = ({
  recommendation,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Preprocessing Steps */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
          <Wrench className="w-4 h-4 text-[var(--accent-primary)]" />
          <h3 className="text-sm font-display font-bold text-[var(--text-primary)] uppercase tracking-wider">
            PREPROCESSING_PIPELINE
          </h3>
        </div>
        <ul className="space-y-2.5">
          {recommendation.preprocessingSteps.map((step, idx) => (
            <li
              key={idx}
              className="text-xs font-mono text-[var(--text-muted)] flex items-start gap-2.5 bg-[var(--bg-base)] p-3 rounded border border-[var(--border-subtle)]"
            >
              <span className="text-[var(--accent-primary)] font-bold">
                [{String(idx + 1).padStart(2, "0")}]
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Feature Engineering Ideas */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
          <Sparkles className="w-4 h-4 text-[var(--accent-secondary)]" />
          <h3 className="text-sm font-display font-bold text-[var(--text-primary)] uppercase tracking-wider">
            FEATURE_ENGINEERING
          </h3>
        </div>
        <ul className="space-y-2.5">
          {recommendation.featureEngineeringIdeas.map((idea, idx) => (
            <li
              key={idx}
              className="text-xs font-mono text-[var(--text-muted)] flex items-start gap-2.5 bg-[var(--bg-base)] p-3 rounded border border-[var(--border-subtle)]"
            >
              <span className="text-[var(--accent-secondary)] font-bold">
                [{String(idx + 1).padStart(2, "0")}]
              </span>
              <span>{idea}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
