import React from "react";
import { Recommendation } from "@/types/recommendation";
import { RecommendationCharts } from "./RecommendationCharts";

interface EvaluationTabProps {
  recommendation: Recommendation;
}

export const EvaluationTab: React.FC<EvaluationTabProps> = ({
  recommendation,
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Evaluation Metrics */}
        <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-3">
            Evaluation metrics
          </h3>
          <ul className="space-y-2">
            {recommendation.evaluationMetrics.map((metric, idx) => (
              <li
                key={idx}
                className="text-xs font-sans text-[var(--text-muted)] flex items-center gap-2.5 bg-[var(--bg-surface)] p-2.5 rounded border border-[var(--border-subtle)]/60"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-dim)]" />
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visualization Suggestions */}
        <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-3">
            Visualization suggestions
          </h3>
          <ul className="space-y-2">
            {recommendation.visualizationSuggestions.map((vis, idx) => (
              <li
                key={idx}
                className="text-xs font-sans text-[var(--text-muted)] flex items-center gap-2.5 bg-[var(--bg-surface)] p-2.5 rounded border border-[var(--border-subtle)]/60"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-dim)]" />
                <span>{vis}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Render Recharts Visualizations */}
      <RecommendationCharts recommendation={recommendation} />
    </div>
  );
};
