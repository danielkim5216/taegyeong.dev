"use client";

import React, { useState } from "react";
import {
  Cpu,
  Server,
  Zap,
  Smartphone,
  Sliders,
  Layers,
  type LucideIcon,
} from "lucide-react";
import {
  HARDWARE_CATEGORIES,
  type HardwareCategory,
  type HardwareTabId,
} from "@/data/portfolioData";

interface HardwareSectionProps {
  className?: string;
  enableScrollFade?: boolean;
  hideHeader?: boolean;
}

type TabKey = "all" | HardwareTabId;

const CATEGORY_ICONS: Record<HardwareTabId, LucideIcon> = {
  system: Cpu,
  overclocking: Zap,
  server: Server,
  electronics: Smartphone,
  peripherals: Sliders,
};

export function HardwareSection({
  className = "",
  enableScrollFade = false,
  hideHeader = false,
}: HardwareSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("all");

  const tabList: { id: TabKey; label: string; icon: LucideIcon }[] = [
    { id: "all", label: "All", icon: Layers },
    { id: "system", label: "System Specs", icon: Cpu },
    { id: "overclocking", label: "Overclocking", icon: Zap },
    { id: "server", label: "Server Specs", icon: Server },
    { id: "electronics", label: "Personal Electronics", icon: Smartphone },
    { id: "peripherals", label: "Peripherals", icon: Sliders },
  ];

  const filteredCategories: HardwareCategory[] =
    activeTab === "all"
      ? HARDWARE_CATEGORIES
      : HARDWARE_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="hardware"
      className={`space-y-6 ${enableScrollFade ? "scroll-fade" : ""} ${className}`}
    >
      {/* Section Title */}
      {!hideHeader && (
        <div className="space-y-1">
          <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
            <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
              <Cpu size={22} className="text-violet-500/75 dark:text-violet-400/75" />
            </span>
            <span>Hardware & Gear</span>
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Workstation, home server, and peripheral specifications.
          </p>
        </div>
      )}

      {/* 5가지 탭 버튼 목록 */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-none">
        {tabList.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all shrink-0 ${
                isActive
                  ? "bg-violet-600 text-white shadow-xs dark:bg-violet-500"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800/80 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              <Icon size={14} className="shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Hardware Cards Grid */}
      <div
        className={`grid gap-4 ${
          activeTab === "all"
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
        }`}
      >
        {filteredCategories.map((card) => {
          const CardIcon = CATEGORY_ICONS[card.id] || Cpu;

          return (
            <div
              key={card.id}
              className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 space-y-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
            >
              {/* Category Header */}
              <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100 pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80">
                <span className="text-violet-600 dark:text-violet-400 inline-flex items-center justify-center shrink-0">
                  <CardIcon size={18} />
                </span>
                <span>{card.title}</span>
              </h3>

              {/* Hardware List */}
              <ul className="space-y-2">
                {card.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start justify-between gap-4 text-xs md:text-sm py-1.5 border-b border-zinc-200/40 dark:border-zinc-800/40 last:border-b-0"
                  >
                    <span className="text-zinc-400 dark:text-zinc-500 font-medium shrink-0 min-w-16 md:min-w-20">
                      {item.label}
                    </span>
                    <span className="text-zinc-800 dark:text-zinc-200 text-right leading-relaxed break-words">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HardwareSection;
