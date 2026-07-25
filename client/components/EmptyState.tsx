import React from "react";
import { Terminal, Sparkles, Layers, FileCheck } from "lucide-react";

export const EmptyState: React.FC = () => {
  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] border-dashed rounded-md p-8 text-center space-y-6">
      <div className="mx-auto w-10 h-10 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded flex items-center justify-center">
        <Terminal className="w-5 h-5 text-[var(--accent-primary)]" />
      </div>

      <div className="space-y-2 max-w-md mx-auto">
        <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
          MISSION CONTROL READY
        </h3>
        <p className="text-xs font-sans text-[var(--text-muted)] leading-relaxed">
          Enter a machine learning target prompt above or click one of the preset templates to scope dataset recommendations, algorithms, and roadmaps.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto pt-2 text-left font-mono">
        <div className="p-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent-primary)]">
            <Sparkles className="w-3 h-3" /> 01. PROMPT
          </div>
          <p className="text-[10px] text-[var(--text-dim)]">Define ML project goal</p>
        </div>

        <div className="p-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-primary)]">
            <Layers className="w-3 h-3 text-[var(--accent-primary)]" /> 02. SYNTHESIS
          </div>
          <p className="text-[10px] text-[var(--text-dim)]">AI designs pipeline</p>
        </div>

        <div className="p-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent-secondary)]">
            <FileCheck className="w-3 h-3" /> 03. EXPORT
          </div>
          <p className="text-[10px] text-[var(--text-dim)]">Download PDF or MD</p>
        </div>
      </div>
    </div>
  );
};
