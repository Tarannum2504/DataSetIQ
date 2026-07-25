"use client";

import React, { useState } from "react";
import { Recommendation } from "@/types/recommendation";
import { searchKaggle, KaggleDataset } from "@/lib/api";
import { Database, Search, Loader2 } from "lucide-react";

interface DatasetsTabProps {
  recommendation: Recommendation;
  projectIdea: string;
}

export const DatasetsTab: React.FC<DatasetsTabProps> = ({
  recommendation,
  projectIdea,
}) => {
  const [kaggleDatasets, setKaggleDatasets] = useState<KaggleDataset[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [kaggleError, setKaggleError] = useState<string | null>(null);

  const handleKaggleSearch = async () => {
    setSearching(true);
    setKaggleError(null);
    try {
      const results = await searchKaggle(projectIdea || recommendation.projectTitle);
      setKaggleDatasets(results);
    } catch (err) {
      setKaggleError(
        err instanceof Error ? err.message : "Failed to search Kaggle datasets."
      );
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-[var(--accent-primary)]" />
          <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
            RECOMMENDED_DATASETS
          </h3>
        </div>

        <button
          onClick={handleKaggleSearch}
          disabled={searching}
          className="px-3.5 py-1.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-primary)] hover:text-[var(--accent-primary)] rounded transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {searching ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Search className="w-3.5 h-3.5" />
          )}
          Search Kaggle for More
        </button>
      </div>

      {recommendation.recommendedDatasets.length === 0 ? (
        <p className="text-[var(--text-muted)] text-xs font-mono">No datasets recommended.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendation.recommendedDatasets.map((dataset, idx) => (
            <div
              key={idx}
              className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-md p-4 space-y-3 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono font-medium uppercase tracking-widest text-[var(--text-dim)] block mb-1">
                  SOURCE: {dataset.source}
                </span>
                <h4 className="text-base font-mono font-bold text-[var(--text-primary)]">
                  {dataset.name}
                </h4>
              </div>

              {dataset.url && (
                <a
                  href={dataset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-primary)] hover:underline pt-2 border-t border-[var(--border-subtle)]"
                >
                  Open dataset ↗
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Kaggle Search Error inline banner */}
      {kaggleError && (
        <div className="p-3 bg-[var(--bg-surface)] border border-[var(--accent-secondary)] rounded text-[var(--accent-secondary)] text-xs font-mono">
          ℹ️ {kaggleError}
        </div>
      )}

      {/* Kaggle Live Results */}
      {kaggleDatasets.length > 0 && (
        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono font-bold text-[var(--text-primary)] uppercase tracking-wider">
              KAGGLE_LIVE_API_RESULTS
            </h4>
            <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase">
              VIA KAGGLE API
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {kaggleDatasets.map((kds, idx) => (
              <div
                key={idx}
                className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded p-3 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h5 className="text-xs font-mono font-bold text-[var(--text-primary)] line-clamp-1">
                    {kds.title}
                  </h5>
                  <span className="text-[10px] font-mono text-[var(--text-dim)] flex-shrink-0">
                    {kds.size}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono text-[var(--text-dim)]">
                    UPDATED: {kds.lastUpdated}
                  </span>
                  <a
                    href={kds.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[var(--accent-primary)] hover:underline"
                  >
                    View Kaggle ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
