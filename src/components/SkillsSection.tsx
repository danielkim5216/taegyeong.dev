"use client";

import React from "react";
import {
  Code2,
  Boxes,
  Database,
  Cloud,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  siTypescript,
  siPython,
  siCplusplus,
  siNextdotjs,
  siReact,
  siNestjs,
  siTailwindcss,
  siMariadb,
  siPrisma,
  siMongodb,
  siDocker,
  siCloudflare,
  siUbuntu,
  siSynology,
  siNginx,
  siGit,
  siGithub,
  type SimpleIcon,
} from "simple-icons";
import { useLocale, useTranslations } from "next-intl";
import {
  getPortfolioData,
  type SkillItem,
  type SkillCategory,
} from "@/data/portfolioData";
import type { Locale } from "@/i18n/routing";

// Lucide Icon 매핑
const LUCIDE_ICONS: Record<string, LucideIcon> = {
  Code2,
  Boxes,
  Database,
  Cloud,
  Server,
  Wrench,
};

// Simple Icons 슬러그 매핑
const SIMPLE_ICONS_MAP: Record<string, SimpleIcon> = {
  typescript: siTypescript,
  python: siPython,
  cplusplus: siCplusplus,
  nextdotjs: siNextdotjs,
  react: siReact,
  nestjs: siNestjs,
  tailwindcss: siTailwindcss,
  mariadb: siMariadb,
  prisma: siPrisma,
  mongodb: siMongodb,
  docker: siDocker,
  cloudflare: siCloudflare,
  ubuntu: siUbuntu,
  synology: siSynology,
  nginx: siNginx,
  git: siGit,
  github: siGithub,
};

interface SkillsSectionProps {
  categories?: SkillCategory[];
}

export function SkillsSection({ categories }: SkillsSectionProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("sections");
  const portfolioData = getPortfolioData(locale);
  const activeCategories = categories || portfolioData.skillCategories;

  return (
    <section id="skills" className="space-y-6 scroll-fade">
      {/* Section Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
          <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
            <Code2 size={24} className="text-violet-500/75 dark:text-violet-400/75" />
          </span>
          <span>{t("skills")}</span>
        </h2>
      </div>

      {/* List of Categories */}
      <div className="grid grid-cols-1 gap-4">
        {activeCategories.map((category) => {
          const CategoryIcon = LUCIDE_ICONS[category.iconName] || Code2;

          return (
            <div
              key={category.id}
              className="p-5 md:p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 space-y-3.5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-base md:text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  <CategoryIcon className="w-4 h-4 text-violet-500 dark:text-violet-400" />
                  <span>{category.title}</span>
                </div>
              </div>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {category.skills.map((skill: SkillItem) => {
                  const simpleIcon = SIMPLE_ICONS_MAP[skill.iconSlug];
                  const rawHex = skill.customHex ?? simpleIcon?.hex ?? "888888";
                  const svgPath = skill.customPath ?? simpleIcon?.path ?? "";
                  const hexColor = `#${rawHex.replace("#", "")}`;

                  const isMonochrome = [
                    "000000",
                    "181717",
                    "0D1117",
                  ].includes(rawHex.toUpperCase().replace("#", ""));

                  return (
                    <div
                      key={skill.name}
                      className="group/skill flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/80 dark:bg-zinc-800/50 hover:bg-white dark:hover:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/60 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs"
                    >
                      {/* Brand Icon SVG */}
                      <div className="w-4 h-4 flex items-center justify-center shrink-0">
                        <svg
                          role="img"
                          viewBox="0 0 24 24"
                          className={`w-4 h-4 transition-transform duration-200 group-hover/skill:scale-115 ${
                            isMonochrome
                              ? "fill-zinc-900 dark:fill-zinc-100"
                              : ""
                          }`}
                          style={!isMonochrome ? { fill: hexColor } : undefined}
                        >
                          <title>{skill.name}</title>
                          <path d={svgPath} />
                        </svg>
                      </div>

                      {/* Brand Name */}
                      <span className="text-xs md:text-sm font-medium text-zinc-700 dark:text-zinc-200 group-hover/skill:text-zinc-900 dark:group-hover/skill:text-white transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SkillsSection;
