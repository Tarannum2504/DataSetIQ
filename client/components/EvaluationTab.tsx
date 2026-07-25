import React from "react";
import { Recommendation } from "@/types/recommendation";
import { RecommendationCharts } from "./RecommendationCharts";
import { Gauge, BarChart3 } from "lucide-react";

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
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
            <Gauge className="w-4 h-4 text-[var(--accent-secondary)]" />
            <h3 className="text-sm font-display font-bold text-[var(--text-primary)] uppercase tracking-wider">
              EVALUATION_METRICS
            </h3>
          </div>
          <ul className="space-y-2">
            {recommendation.evaluationMetrics.map((metric, idx) => (
              <li
                key={idx}
                className="text-xs font-mono text-[var(--text-muted)] flex items-center gap-2.5 bg-[var(--bg-base)] p-2.5 rounded border border-[var(--border-subtle)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visualization Suggestions */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
            <BarChart3 className="w-4 h-4 text-[var(--accent-primary)]" />
            <h3 className="text-sm font-display font-bold text-[var(--text-primary)] uppercase tracking-wider">
              VISUALIZATION_SUGGESTIONS
            </h3>
          </div>
          <ul className="space-y-2">
            {recommendation.visualizationSuggestions.map((vis, idx) => (
              <li
                key={idx}
                className="text-xs font-mono text-[var(--text-muted)] flex items-center gap-2.5 bg-[var(--bg-base)] p-2.5 rounded border border-[var(--border-subtle)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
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
