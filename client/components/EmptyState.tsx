import React from "react";

export const EmptyState: React.FC = () => {
  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-8 text-center space-y-5">
      <div className="space-y-1.5 max-w-md mx-auto">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">
          Ready to scope your project
        </h3>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          Describe your ML project idea above or select a template to generate dataset recommendations, model architectures, and an implementation roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto pt-2 text-left">
        <div className="p-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-primary)] block">
            1. Describe
          </span>
          <p className="text-xs text-[var(--text-dim)]">Enter your ML project goal</p>
        </div>

        <div className="p-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded space-y-1">
          <span className="text-xs font-semibold text-[var(--text-primary)] block">
            2. Scope
          </span>
          <p className="text-xs text-[var(--text-dim)]">AI generates complete plan</p>
        </div>

        <div className="p-3 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-secondary)] block">
            3. Export
          </span>
          <p className="text-xs text-[var(--text-dim)]">Export as PDF, MD or README</p>
        </div>
      </div>
    </div>
  );
};
