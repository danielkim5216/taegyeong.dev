"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  Sun,
  Moon,
  Briefcase,
  GraduationCap,
  Award,
  Server,
  Terminal,
  BookOpen,
  Mail,
  Cpu,
  ChevronRight,
} from "lucide-react";
import { getPortfolioData } from "@/data/portfolioData";
import { CareerBox } from "@/components/CareerBox";
import { CertificationBox } from "@/components/CertificationBox";
import { SkillsSection } from "@/components/SkillsSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/i18n/routing";

export default function Portfolio() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const locale = useLocale() as Locale;
  const tNav = useTranslations("nav");
  const tAbout = useTranslations("about");
  const tSections = useTranslations("sections");
  const tFooter = useTranslations("footer");

  const portfolioData = getPortfolioData(locale);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -50px 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll(".scroll-fade");

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#FFFFFF] dark:bg-[#1A1A1A] text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-[#1A1A1A]/70 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg tracking-tight hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            {portfolioData.name}
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label={tNav("theme")}
            >
              {theme === "dark" ? (
                <Sun size={18} className="text-zinc-200" />
              ) : (
                <Moon size={18} className="text-zinc-700" />
              )}
            </button>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 space-y-32 pb-32">
        {/* About */}
        <section
          id="about"
          className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12 space-y-6"
        >
          <div className="flex items-center gap-2 text-violet-500 dark:text-violet-400 font-semibold text-sm animate-fade-in-1">
            <Terminal size={18} />
            <span>{portfolioData.title}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight animate-fade-in-2">
            {portfolioData.name}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-base max-w-2xl animate-fade-in-3">
            {portfolioData.description}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-2 animate-fade-in-3">
            <a
              href="https://github.com/danielkim5216"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm font-medium transition-colors shrink-0"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>{tAbout("github")}</span>
            </a>
            <a
              href="https://www.linkedin.com/in/taegyeong-kim-082b35319/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm font-medium transition-colors shrink-0"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.7a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
              </svg>
              <span>{tAbout("linkedin")}</span>
            </a>
            <a
              href="https://logistic216.tistory.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm font-medium transition-colors shrink-0"
            >
              <BookOpen size={16} />
              <span>{tAbout("blog")}</span>
            </a>
            <a
              href="mailto:danielkim5216@syusw.ac.kr"
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm font-medium transition-colors shrink-0"
            >
              <Mail size={16} />
              <span>{tAbout("contact")}</span>
            </a>
          </div>
        </section>

        {/* Skills & Stack */}
        <SkillsSection />

        {/* Education */}
        <section className="space-y-6 scroll-fade">
          <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
            <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
              <GraduationCap
                size={25}
                className="text-violet-500/75 dark:text-violet-400/75"
              />
            </span>
            <span>{tSections("education")}</span>
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {portfolioData.education.map((edu, idx) => (
              <CareerBox
                key={idx}
                name={edu.name}
                position={edu.position}
                startDate={edu.startDate}
                endDate={edu.endDate}
                description={edu.description}
              />
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="space-y-6 scroll-fade">
          <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
            <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
              <Award
                size={22}
                className="text-violet-500/75 dark:text-violet-400/75"
              />
            </span>
            <span>{tSections("certifications")}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {portfolioData.certifications.map((cert, idx) => (
              <CertificationBox
                key={idx}
                name={cert.name}
                issuer={cert.issuer}
                date={cert.date}
              />
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="space-y-6 scroll-fade">
          <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
            <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
              <Briefcase
                size={20}
                className="text-violet-500/75 dark:text-violet-400/75"
              />
            </span>
            <span>{tSections("careers")}</span>
          </h2>
          <div className="space-y-4">
            {portfolioData.careers.map((career, idx) => (
              <CareerBox
                key={idx}
                name={career.name}
                position={career.position}
                startDate={career.startDate}
                endDate={career.endDate}
                description={career.description}
              />
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6 scroll-fade">
          <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
            <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
              <Server
                size={19}
                className="text-violet-500/75 dark:text-violet-400/75"
              />
            </span>
            <span>{tSections("projects")}</span>
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {portfolioData.projects.map((project, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-lg leading-snug">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                      {project.blogUrl && (
                        <a
                          href={project.blogUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                          aria-label="Blog Post"
                          title="Blog Post"
                        >
                          <BookOpen size={18} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                          aria-label="GitHub Repository"
                          title="GitHub Repository"
                        >
                          <svg
                            className="w-5 h-5 fill-current"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs px-2.5 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 text-sm text-zinc-500">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Copyright & Social Links */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <p>© 2026 {portfolioData.name}. {tFooter("rights")}</p>
            <div className="flex items-center gap-1 sm:border-l sm:border-zinc-300 sm:dark:border-zinc-700 sm:pl-3">
              <a
                href="https://github.com/danielkim5216"
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>

              <a
                href="https://logistic216.tistory.com/"
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                aria-label="Blog"
              >
                <BookOpen size={16} />
              </a>

              <a
                href="https://www.linkedin.com/in/taegyeong-kim-082b35319/"
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.7a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Hardware Link */}
          <Link
            href="/myhardware"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <Cpu
              size={15}
              className="text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors"
            />
            <span>{tFooter("hardwareLink")}</span>
            <ChevronRight
              size={14}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </footer>
    </div>
  );
}
