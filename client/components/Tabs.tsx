"use client";

import React from "react";
import {
  LayoutDashboard,
  Database,
  Cpu,
  Wrench,
  BarChart3,
  GitBranch,
} from "lucide-react";

export interface TabItem {
  id: string;
  label: string;
  icon?: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

const TAB_ICONS: Record<string, React.ReactNode> = {
  overview: <LayoutDashboard className="w-4 h-4" />,
  datasets: <Database className="w-4 h-4" />,
  algorithms: <Cpu className="w-4 h-4" />,
  preprocessing: <Wrench className="w-4 h-4" />,
  evaluation: <BarChart3 className="w-4 h-4" />,
  roadmap: <GitBranch className="w-4 h-4" />,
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
          const icon = TAB_ICONS[tab.id];

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`pb-3 text-sm font-medium transition-all relative flex items-center gap-2 ${
                isActive
                  ? "text-[var(--accent-primary)] font-semibold border-b-2 border-[var(--accent-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border-b-2 border-transparent"
              }`}
            >
              {icon && (
                <span className={isActive ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"}>
                  {icon}
                </span>
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
