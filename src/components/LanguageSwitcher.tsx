"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter, Link, type Locale } from "@/i18n/routing";
import { Menu, X, Globe, Cpu, Home, Check } from "lucide-react";

const LANGUAGES: { code: Locale; label: string; nativeName: string }[] = [
  { code: "ko", label: "한국어", nativeName: "한국어" },
  { code: "en", label: "English", nativeName: "English" },
  { code: "ja", label: "日本語", nativeName: "日本語" },
];

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");
  const menuRef = useRef<HTMLDivElement>(null);

  // 외부 클릭 시 드롭다운 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // 언어 변경 처리
  const handleLocaleChange = (newLocale: Locale) => {
    setIsOpen(false);
    if (newLocale === locale) return;
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* 햄버거 메뉴 버튼 */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus:outline-hidden focus:ring-2 focus:ring-violet-500/50"
        aria-label={t("menu")}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={19} className="text-zinc-700 dark:text-zinc-200" />
        ) : (
          <Menu size={19} className="text-zinc-700 dark:text-zinc-200" />
        )}
      </button>

      {/* 작은 드롭다운 메뉴 */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-[#202020] border border-zinc-200 dark:border-zinc-800 shadow-xl py-2 z-50 text-sm animate-in fade-in zoom-in-95 duration-150">
          {/* 네비게이션 메뉴 */}
          <div className="px-2 py-1 space-y-0.5">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors ${
                pathname === "/"
                  ? "bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 font-medium"
                  : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
              }`}
            >
              <Home size={16} />
              <span>{t("home")}</span>
            </Link>

            <Link
              href="/myhardware"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors ${
                pathname === "/myhardware"
                  ? "bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 font-medium"
                  : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
              }`}
            >
              <Cpu size={16} />
              <span>{t("hardware")}</span>
            </Link>
          </div>

          <div className="my-1.5 border-t border-zinc-100 dark:border-zinc-800/80" />

          {/* 언어 설정 헤더 */}
          <div className="px-4 py-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            <Globe size={13} />
            <span>{t("language")}</span>
          </div>

          {/* 언어 선택 목록 */}
          <div className="px-2 py-1 space-y-0.5">
            {LANGUAGES.map((lang) => {
              const isSelected = locale === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleLocaleChange(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                    isSelected
                      ? "bg-violet-500/10 text-violet-600 dark:text-violet-400 font-medium"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{lang.nativeName}</span>
                    <span className="text-xs text-zinc-400 dark:text-zinc-500 uppercase">
                      ({lang.code})
                    </span>
                  </span>
                  {isSelected && <Check size={15} className="text-violet-500" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
