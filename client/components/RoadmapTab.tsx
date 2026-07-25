"use client";

import React, { useState } from "react";
import { Recommendation } from "@/types/recommendation";
import { generateResumeBullets } from "@/lib/api";
import { Check, Briefcase, Copy, Loader2 } from "lucide-react";

interface RoadmapTabProps {
  recommendation: Recommendation;
}

export const RoadmapTab: React.FC<RoadmapTabProps> = ({
  recommendation,
}) => {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [bullets, setBullets] = useState<string[]>([]);
  const [generatingBullets, setGeneratingBullets] = useState<boolean>(false);
  const [bulletsError, setBulletsError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleGenerateBullets = async () => {
    setGeneratingBullets(true);
    setBulletsError(null);
    try {
      const res = await generateResumeBullets(recommendation);
      setBullets(res);
    } catch (err) {
      setBulletsError(
        err instanceof Error ? err.message : "Failed to generate resume bullets."
      );
    } finally {
      setGeneratingBullets(false);
    }
  };

  const copyBullet = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">
          Implementation roadmap
        </h3>
        <span className="text-xs font-medium text-[var(--text-dim)]">
          {Object.values(checkedSteps).filter(Boolean).length} of {recommendation.roadmap.length} completed
        </span>
      </div>

      {/* Connected Pipeline Vertical Line */}
      <div className="relative pl-7 sm:pl-9 space-y-5 before:absolute before:left-3.5 sm:before:left-4.5 before:top-4 before:bottom-4 before:w-[2px] before:bg-[var(--accent-primary)]">
        {recommendation.roadmap.map((step, idx) => {
          const isChecked = !!checkedSteps[idx];
          const stepNumber = String(idx + 1).padStart(2, "0");

          return (
            <div
              key={idx}
              onClick={() => toggleStep(idx)}
              className={`relative flex items-start gap-4 p-4 rounded-md border transition-colors cursor-pointer select-none ${
                isChecked
                  ? "bg-[var(--bg-base)] border-[var(--accent-primary)]"
                  : "bg-[var(--bg-base)] border-[var(--border-subtle)] hover:border-[var(--text-dim)]"
              }`}
            >
              {/* Square Node on Vertical Line */}
              <div
                className={`absolute -left-7 sm:-left-9 top-4 -translate-x-1/2 w-6 h-6 rounded-[4px] border flex items-center justify-center text-xs font-mono font-bold transition-colors ${
                  isChecked
                    ? "bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--bg-base)]"
                    : "bg-[var(--bg-surface-raised)] border-[var(--accent-primary)] text-[var(--accent-primary)]"
                }`}
              >
                {isChecked ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : stepNumber}
              </div>

              {/* Step Content */}
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--text-dim)]">
                    Phase {stepNumber}
                  </span>
                  {isChecked && (
                    <span className="text-xs font-semibold text-[var(--accent-primary)]">
                      Completed
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm font-sans transition-colors ${
                    isChecked
                      ? "text-[var(--text-dim)] line-through"
                      : "text-[var(--text-primary)] font-medium"
                  }`}
                >
                  {step}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Resume Bullet Generator Panel */}
      <div className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h4 className="text-sm font-semibold text-[var(--text-primary)]">
            Resume experience bullets
          </h4>

          <button
            onClick={handleGenerateBullets}
            disabled={generatingBullets}
            className="px-3.5 py-1.5 bg-[var(--bg-base)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {generatingBullets ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Briefcase className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            )}
            Generate resume bullets
          </button>
        </div>

        {bulletsError && (
          <p className="text-xs text-red-400">⚠️ {bulletsError}</p>
        )}

        {bullets.length > 0 && (
          <div className="space-y-2 bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-4">
            {bullets.map((bullet, idx) => (
              <div
                key={idx}
                className="bg-[var(--bg-surface)] border border-[var(--border-subtle)]/60 rounded p-3 flex items-start justify-between gap-3"
              >
                <p className="text-xs font-sans text-[var(--text-muted)] font-medium leading-relaxed">
                  • {bullet}
                </p>
                <button
                  onClick={() => copyBullet(bullet, idx)}
                  className="px-2 py-1 bg-[var(--bg-base)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-muted)] rounded flex items-center gap-1 transition-colors flex-shrink-0"
                >
                  {copiedIdx === idx ? (
                    <span className="text-[var(--accent-primary)] font-semibold">Copied</span>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
