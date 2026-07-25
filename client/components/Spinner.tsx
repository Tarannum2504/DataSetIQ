import React from "react";
import { Loader2 } from "lucide-react";

interface SpinnerProps {
  label?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  label = "Generating project plan...",
}) => {
  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-8 flex flex-col items-center justify-center space-y-3 text-center">
      <Loader2 className="w-6 h-6 text-[var(--accent-primary)] animate-spin" />
      <div className="space-y-1">
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          {label}
        </p>
        <p className="text-xs text-[var(--text-dim)]">
          Analyzing datasets, model architectures, and preprocessing pipelines
        </p>
      </div>
    </div>
  );
};
