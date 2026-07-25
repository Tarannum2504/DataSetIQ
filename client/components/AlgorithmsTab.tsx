import React from "react";
import { Recommendation } from "@/types/recommendation";

interface AlgorithmsTabProps {
  recommendation: Recommendation;
}

export const AlgorithmsTab: React.FC<AlgorithmsTabProps> = ({
  recommendation,
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">
        Recommended algorithms
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {recommendation.algorithms.map((algo, idx) => (
          <div
            key={idx}
            className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-3.5 flex items-center justify-between text-sm font-medium text-[var(--text-primary)]"
          >
            <span className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]" />
              {algo}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
