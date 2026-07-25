"use client";

import React, { useState } from "react";
import { Recommendation } from "@/types/recommendation";
import { exportAsMarkdown, exportAsPdf } from "@/lib/export";
import { generateReadme } from "@/lib/api";
import { FileCode, FileText, FileCheck, Loader2, Copy } from "lucide-react";

interface OverviewTabProps {
  recommendation: Recommendation;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  recommendation,
}) => {
  const [readmeText, setReadmeText] = useState<string | null>(null);
  const [generatingReadme, setGeneratingReadme] = useState<boolean>(false);
  const [readmeError, setReadmeError] = useState<string | null>(null);
  const [copiedReadme, setCopiedReadme] = useState<boolean>(false);

  const handleGenerateReadme = async () => {
    setGeneratingReadme(true);
    setReadmeError(null);
    try {
      const text = await generateReadme(recommendation);
      setReadmeText(text);
    } catch (err) {
      setReadmeError(err instanceof Error ? err.message : "Failed to generate README.");
    } finally {
      setGeneratingReadme(false);
    }
  };

  const copyReadme = () => {
    if (readmeText) {
      navigator.clipboard.writeText(readmeText);
      setCopiedReadme(true);
      setTimeout(() => setCopiedReadme(false), 2000);
    }
  };

  const downloadReadmeFile = () => {
    if (readmeText) {
      const blob = new Blob([readmeText], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "README.md";
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const isBeginner = recommendation.difficultyLevel.toLowerCase().includes("beginner");

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-primary)] mb-1">
            <span>&gt;</span>
            <span className="uppercase tracking-wider font-semibold">SYSTEM_ARCHITECTURE_BLUEPRINT</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)]">
            {recommendation.projectTitle}
          </h2>
        </div>

        {/* Export Toolbar */}
        <div className="flex items-center gap-2 flex-wrap flex-shrink-0">
          <button
            onClick={() => exportAsMarkdown(recommendation)}
            className="px-3.5 py-2 bg-[var(--bg-base)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded transition-all flex items-center gap-1.5"
            title="Download recommendation in Markdown format"
          >
            <FileCode className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            Export MD
          </button>
          <button
            onClick={() => exportAsPdf(recommendation)}
            className="px-3.5 py-2 bg-[var(--bg-base)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded transition-all flex items-center gap-1.5"
            title="Download recommendation as a PDF document"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            Export PDF
          </button>
          <button
            onClick={handleGenerateReadme}
            disabled={generatingReadme}
            className="px-4 py-2 bg-[var(--accent-primary)] hover:brightness-110 text-[var(--bg-base)] font-bold text-xs font-sans rounded transition-all flex items-center gap-1.5 disabled:opacity-50"
          >
            {generatingReadme ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileCheck className="w-3.5 h-3.5" />
            )}
            Generate README.md
          </button>
        </div>
      </div>

      {/* 3 Metric Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-4 space-y-1.5">
          <span className="text-xs font-mono text-[var(--text-dim)] uppercase tracking-wider block">
            PROBLEM_CATEGORY
          </span>
          <p className="text-xl font-bold font-sans text-[var(--text-primary)]">
            {recommendation.problemType}
          </p>
        </div>

        <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-4 space-y-1.5">
          <span className="text-xs font-mono text-[var(--text-dim)] uppercase tracking-wider block">
            DIFFICULTY_RATING
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isBeginner ? "bg-[var(--accent-primary)]" : "bg-[var(--accent-secondary)]"
              }`}
            />
            <p className="text-xl font-bold font-sans text-[var(--text-primary)]">
              {recommendation.difficultyLevel}
            </p>
          </div>
        </div>

        <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-4 space-y-1.5">
          <span className="text-xs font-mono text-[var(--text-dim)] uppercase tracking-wider block">
            EST_COMPLETION_TIME
          </span>
          <p className="text-xl font-bold font-sans text-[var(--accent-primary)]">
            {recommendation.estimatedCompletionTime}
          </p>
        </div>
      </div>

      {/* Generated README Modal Block */}
      {readmeError && (
        <div className="p-3 bg-red-950/60 border border-red-900 text-red-300 text-xs font-mono rounded">
          ⚠️ {readmeError}
        </div>
      )}

      {readmeText && (
        <div className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-md p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <h3 className="text-xs font-mono font-bold text-[var(--accent-primary)] uppercase tracking-wider">
              GENERATED_README.MD
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={copyReadme}
                className="px-3 py-1.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)] rounded flex items-center gap-1.5 transition-all"
              >
                {copiedReadme ? (
                  <span className="text-[var(--accent-primary)] font-bold">COPIED!</span>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
              <button
                onClick={downloadReadmeFile}
                className="px-3.5 py-1.5 bg-[var(--accent-primary)] text-[var(--bg-base)] text-xs font-bold font-sans rounded flex items-center gap-1.5"
              >
                Download README
              </button>
            </div>
          </div>

          <pre className="p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded text-xs font-mono text-[var(--text-muted)] overflow-x-auto max-h-96 whitespace-pre-wrap leading-relaxed">
            {readmeText}
          </pre>
        </div>
      )}
    </div>
  );
};
