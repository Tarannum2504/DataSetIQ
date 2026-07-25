import React from "react";
import { Recommendation } from "@/types/recommendation";
import { Cpu } from "lucide-react";

interface AlgorithmsTabProps {
  recommendation: Recommendation;
}

export const AlgorithmsTab: React.FC<AlgorithmsTabProps> = ({
  recommendation,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Cpu className="w-4 h-4 text-[var(--accent-primary)]" />
        <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
          MODEL_ALGORITHMS
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {recommendation.algorithms.map((algo, idx) => (
          <div
            key={idx}
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-3.5 flex items-center justify-between text-xs font-mono text-[var(--text-primary)]"
          >
            <span className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              {algo}
            </span>
            <span className="text-[10px] text-[var(--text-dim)] uppercase">READY</span>
          </div>
        ))}
      </div>
    </div>
  );
};
