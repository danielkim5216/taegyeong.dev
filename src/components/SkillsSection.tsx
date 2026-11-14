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

/**
 * Microsoft 상표 가이드라인으로 인해 simple-icons 공식 라이브러리(v13+)에서
 * 제외된 Azure와 VS Code의 공식 브랜드 SVG 및 컬러를 호환성 유지를 위해 정의합니다.
 */
const siAzureCustom: SimpleIcon = {
  title: "Azure",
  slug: "azure",
  hex: "0089D6",
  path: "M5.483 21.3H2.4L14.084 2.7h3.084L5.483 21.3zm7.733 0l-3.21-5.116 7.4-8.084h3.084L13.216 21.3z",
  svg: "",
  source: "",
  guidelines: undefined,
  license: undefined,
};

const siVscodeCustom: SimpleIcon = {
  title: "VS Code",
  slug: "vscode",
  hex: "007ACC",
  path: "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.313V3.687a1.5 1.5 0 0 0-.85-1.1zm-6.17 14.544l-7.31-6.666 7.31-6.666v13.332z",
  svg: "",
  source: "",
  guidelines: undefined,
  license: undefined,
};

interface SkillItem {
  name: string;
  icon: SimpleIcon;
  customHex?: string;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Language",
    icon: Code2,
    skills: [
      { name: "TypeScript", icon: siTypescript },
      { name: "Python", icon: siPython },
      { name: "C++", icon: siCplusplus },
    ],
  },
  {
    title: "Framework",
    icon: Boxes,
    skills: [
      { name: "Next.js", icon: siNextdotjs },
      { name: "React", icon: siReact },
      { name: "NestJS", icon: siNestjs },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "Mariadb", icon: siMariadb },
      { name: "MongoDB", icon: siMongodb },
      { name: "Prisma", icon: siPrisma },
    ],
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: [
      { name: "Azure", icon: siAzureCustom },
      { name: "Cloudflare", icon: siCloudflare },
    ],
  },
  {
    title: "Server & Infrastructure",
    icon: Server,
    skills: [
      { name: "Ubuntu", icon: siUbuntu },
      { name: "Synology", icon: siSynology },
      { name: "Nginx", icon: siNginx },
      { name: "Docker", icon: siDocker },
    ],
  },
  {
    title: "Tools & Misc",
    icon: Wrench,
    skills: [
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
      { name: "VS Code", icon: siVscodeCustom },
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="space-y-6 scroll-fade">
      {/* Section Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
          <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
            <Code2 size={24} className="text-violet-500/75 dark:text-violet-400/75" />
          </span>
          Skills & Stack
        </h2>
      </div>

      {/* List of Categories (Education처럼 가로로 길게 1열 배치) */}
      <div className="grid grid-cols-1 gap-4">
        {SKILL_CATEGORIES.map((category) => {
          const CategoryIcon = category.icon;

          return (
            <div
              key={category.title}
              className="p-5 md:p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 space-y-3.5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-base md:text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    <CategoryIcon className="w-4 h-4" />
                  <span>{category.title}</span>
                </div>
              </div>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {category.skills.map((skill) => {
                  const rawHex = skill.customHex ?? skill.icon.hex;
                  const hexColor = `#${rawHex.replace("#", "")}`;

                  // 다크모드에서 식별이 어려운 매우 어두운 색상(Next.js, GitHub 등) 처리
                  const isMonochrome =
                    ["000000", "181717", "0D1117"].includes(rawHex.toUpperCase().replace("#", ""));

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
                          <path d={skill.icon.path} />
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
