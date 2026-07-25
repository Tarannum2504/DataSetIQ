"use client";

import React, { useState } from "react";
import { Recommendation } from "@/types/recommendation";
import { getRecommendation } from "@/lib/api";

import { ProjectInput } from "@/components/ProjectInput";
import { Tabs, TabItem } from "@/components/Tabs";
import { OverviewTab } from "@/components/OverviewTab";
import { DatasetsTab } from "@/components/DatasetsTab";
import { AlgorithmsTab } from "@/components/AlgorithmsTab";
import { PreprocessingTab } from "@/components/PreprocessingTab";
import { EvaluationTab } from "@/components/EvaluationTab";
import { RoadmapTab } from "@/components/RoadmapTab";
import { Spinner } from "@/components/Spinner";
import { EmptyState } from "@/components/EmptyState";
import { AlertCircle, X } from "lucide-react";

const TABS: TabItem[] = [
  { id: "overview", label: "Overview" },
  { id: "datasets", label: "Datasets" },
  { id: "algorithms", label: "Algorithms" },
  { id: "preprocessing", label: "Preprocessing & Features" },
  { id: "evaluation", label: "Evaluation & Visualization" },
  { id: "roadmap", label: "Roadmap" },
];

export default function Home() {
  const [projectIdea, setProjectIdea] = useState<string>("");
  const [result, setResult] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("overview");

  const handleGenerate = async (ideaToUse?: string) => {
    const inputStr = (ideaToUse !== undefined ? ideaToUse : projectIdea).trim();

    if (!inputStr) {
      setError("Please enter a project idea first.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const data = await getRecommendation(inputStr);
      setResult(data);
      setProjectIdea(inputStr);
      setActiveTab("overview");
    } catch (err) {
      console.error("Recommendation request failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to generate recommendation. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-blueprint-grid">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Mission Control Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-primary)]">
            <span>&gt;</span>
            <span className="uppercase tracking-widest font-semibold">AI Project Planner</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)] tracking-tight">
            DataSetIQ
          </h1>
          <p className="text-sm text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Engineered instrument panel for machine learning project scoping. Turn raw ideas into validated dataset recommendations, model architectures, and implementation roadmaps.
          </p>
        </div>

        {/* Input Form & Preset Templates */}
        <ProjectInput
          value={projectIdea}
          onChange={setProjectIdea}
          onSubmit={handleGenerate}
          loading={loading}
        />

        {/* Dismissible Error Banner */}
        {error && (
          <div className="bg-[var(--bg-surface)] border border-[var(--accent-secondary)] text-[var(--accent-secondary)] px-4 py-3 rounded-md flex items-center justify-between shadow-none text-xs font-mono">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[var(--accent-secondary)] flex-shrink-0" />
              <p>{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-[var(--accent-secondary)] hover:text-white p-1"
              aria-label="Dismiss error banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && <Spinner label="SYNTHESIZING_PROJECT_SCOPE..." />}

        {/* Empty State (Before Generation) */}
        {!result && !loading && <EmptyState />}

        {/* Tabbed Results Section */}
        {result && !loading && (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-6">
            <Tabs
              tabs={TABS}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

            <div className="pt-2">
              {activeTab === "overview" && (
                <OverviewTab recommendation={result} />
              )}
              {activeTab === "datasets" && (
                <DatasetsTab recommendation={result} projectIdea={projectIdea} />
              )}
              {activeTab === "algorithms" && (
                <AlgorithmsTab recommendation={result} />
              )}
              {activeTab === "preprocessing" && (
                <PreprocessingTab recommendation={result} />
              )}
              {activeTab === "evaluation" && (
                <EvaluationTab recommendation={result} />
              )}
              {activeTab === "roadmap" && (
                <RoadmapTab recommendation={result} />
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
