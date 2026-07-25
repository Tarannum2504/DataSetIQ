"use client";

import React from "react";
import {
  LayoutDashboard,
  Database,
  Cpu,
  Wrench,
  BarChart3,
  GitCommit,
  LucideIcon,
} from "lucide-react";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

const TAB_ICONS: Record<string, LucideIcon> = {
  overview: LayoutDashboard,
  datasets: Database,
  algorithms: Cpu,
  preprocessing: Wrench,
  evaluation: BarChart3,
  roadmap: GitCommit,
};

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="border-b border-[var(--border-subtle)] mb-6 overflow-x-auto no-scrollbar">
      <nav className="flex space-x-6 min-w-max" aria-label="Tabs">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = TAB_ICONS[tab.id] || LayoutDashboard;
          const cleanLabel = tab.label.replace(/^[\u1F300-\u1F9FF\u2600-\u26FF]\s*/, "");

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`pb-3 font-display font-medium text-xs sm:text-sm tracking-wide transition-all relative flex items-center gap-2 ${
                isActive
                  ? "text-[var(--text-primary)] font-bold border-b-2 border-[var(--accent-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border-b-2 border-transparent"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive ? "text-[var(--accent-primary)]" : "text-[var(--text-dim)]"
                }`}
              />
              {cleanLabel}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
