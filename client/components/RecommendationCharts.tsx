"use client";

import React from "react";
import { Recommendation } from "@/types/recommendation";
import { hashToScore } from "@/lib/utils";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

interface RecommendationChartsProps {
  recommendation: Recommendation;
}

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#8b5cf6", "#06b6d4"];

export const RecommendationCharts: React.FC<RecommendationChartsProps> = ({
  recommendation,
}) => {
  // 1. Horizontal Bar Chart Data (Algorithms vs Suitability Score)
  const barData = recommendation.algorithms.map((algo) => ({
    name: algo,
    score: hashToScore(algo + recommendation.projectTitle),
  }));

  // 2. Pie/Donut Chart Data (Roadmap Categorization)
  const categories: Record<string, number> = {
    Data: 0,
    Modeling: 0,
    Evaluation: 0,
    Deployment: 0,
    Other: 0,
  };

  recommendation.roadmap.forEach((step) => {
    const lower = step.toLowerCase();
    if (
      lower.includes("data") ||
      lower.includes("collect") ||
      lower.includes("clean") ||
      lower.includes("eda") ||
      lower.includes("preprocess") ||
      lower.includes("impute")
    ) {
      categories.Data += 1;
    } else if (
      lower.includes("feature") ||
      lower.includes("model") ||
      lower.includes("train") ||
      lower.includes("algorithm") ||
      lower.includes("tune")
    ) {
      categories.Modeling += 1;
    } else if (
      lower.includes("evaluat") ||
      lower.includes("metric") ||
      lower.includes("test") ||
      lower.includes("score")
    ) {
      categories.Evaluation += 1;
    } else if (
      lower.includes("deploy") ||
      lower.includes("api") ||
      lower.includes("dashboard") ||
      lower.includes("monitor")
    ) {
      categories.Deployment += 1;
    } else {
      categories.Other += 1;
    }
  });

  const pieData = Object.entries(categories)
    .filter(([_, count]) => count > 0)
    .map(([name, value]) => ({ name, value }));

  return (
    <div className="mt-8 pt-6 border-t border-slate-700/80 space-y-8">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        📊 Visual Analytics & Insights
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Horizontal Bar Chart */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
            Model Suitability Comparison
          </h4>
          <div className="h-64 w-full">
            {barData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barData}
                  layout="vertical"
                  margin={{ top: 10, right: 20, left: 40, bottom: 10 }}
                >
                  <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#94a3b8"
                    width={90}
                    tick={{ fontSize: 11, fill: "#cbd5e1" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "0.5rem",
                      color: "#f8fafc",
                    }}
                    formatter={(value: any) => [`${value}%`, "Suitability"]}
                  />
                  <Bar dataKey="score" fill="#6366f1" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400">No algorithm data available.</p>
            )}
          </div>
          <p className="text-xs text-slate-400 italic text-center">
            ℹ️ Illustrative comparison — run your own experiments for real benchmarks.
          </p>
        </div>

        {/* Donut Chart */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
            Roadmap Milestone Breakdown
          </h4>
          <div className="h-64 w-full">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "0.5rem",
                      color: "#f8fafc",
                    }}
                    formatter={(value: any) => [`${value} steps`, "Count"]}
                  />
                  <Legend
                    formatter={(value) => (
                      <span className="text-slate-300 text-xs font-medium mr-2">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400">No roadmap data available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
