import React from "react";
import { Terminal } from "lucide-react";

interface SpinnerProps {
  label?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  label = "Synthesizing AI project architecture...",
}) => {
  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-8 flex flex-col items-center justify-center space-y-4 text-center">
      <div className="relative w-12 h-12 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent-primary)] animate-spin" />
        <Terminal className="w-4 h-4 text-[var(--accent-primary)] absolute" />
      </div>

      <div className="space-y-1 font-mono">
        <p className="text-xs font-bold text-[var(--text-primary)] tracking-wide uppercase">
          &gt; {label}
        </p>
        <p className="text-[11px] text-[var(--text-dim)]">
          Querying datasets, model architectures, and preprocessing pipelines
        </p>
      </div>
    </div>
  );
};
