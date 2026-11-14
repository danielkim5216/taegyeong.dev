import React from "react";
import { Cpu } from "lucide-react";

interface GearItem {
  label: string;
  value: string;
}

interface HardwareCategory {
  title: string;
  icon: React.ReactNode;
  items: GearItem[];
}

const HARDWARE_DATA: HardwareCategory[] = [
  {
    title: "System Specs",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    items: [
      { label: "CPU", value: "Intel® Core™ i5-12600K" },
      { label: "M/B", value: "ASUS TUF Gaming Z690-PLUS D4" },
      { label: "GPU", value: "COLORFUL iGame GeForce RTX 5070Ti ULTRA OC SFF D7 16GB" },
      {
        label: "RAM",
        value: "G.SKILL DDR4-3200 CL14 TRIDENT Z 32GB (OC CL18 3800)",
      },
      {
        label: "Storage",
        value:
          "Samsung SSD 970 EVO Plus 500GB / WD_BLACK SN850X 1TB / TOSHIBA MQ04ABF100 1TB",
      },
      {
        label: "PSU",
        value: "Seasonic A12-700",
      },
      { label: "CPU/SYS FAN", value: "3RSYS CSI 240 / ARCTIC P12 PST" },
      { label: "CASE", value: "BRAVOTEC TREZR X9 920T" },
      { label: "OS", value: "Windows 11 Pro" },
    ],
  },
  {
    title: "Server Specs",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="22" y1="12" x2="2" y2="12" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        <line x1="6" y1="16" x2="6.01" y2="16" />
        <line x1="10" y1="16" x2="10.01" y2="16" />
      </svg>
    ),
    items: [
      { label: "CPU", value: "Intel® Pentium™ Gold G5400" },
      { label: "M/B", value: "GIGABYTE H310N" },
      { label: "RAM", value: "SAMSUNG DDR4 16GB 2666" },
      { label: "PSU", value: "SilverStone Strider ST45SF" },
      { label: "CASE", value: "JONSBO N2 NAS" },
      { label: "Storage", value: "WD RED PLUS WD40EFPX 4TB" },
      { label: "OS", value: "Synology DSM" },
    ],
  },
  {
    title: "Personal Electronics",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
    items: [
      { label: "Phone", value: "Samsung Galaxy S25 Ultra 512GB" },
      { label: "Earbuds", value: "Apple AirPods Pro Gen 2" },
      { label: "Tablet", value: "Apple iPad Air M2 128GB" },
      { label: "Laptop", value: "Apple MacBook Pro M3 14\" 512GB" },
      { label: "PowerBank", value: "Anker 533 Power Bank" },
    ],
  },
  {
    title: "Peripherals",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 16h8" />
      </svg>
    ),
    items: [
      { label: "Monitor", value: "DELL Alienware AW2720HF" },
      { label: "Keyboard", value: "Everglide AE64Pro Full Custom" },
      { label: "Mouse", value: "VXE R1 PRO MAX" },
      {
        label: "Audio",
        value: "7Hz Zero 2 / SteelSeries ARCTIS NOVA 7 WIRELESS",
      },
      { label: "MIC", value: "FIFINE Technology K688" },
    ],
  },
];

interface HardwareSectionProps {
  className?: string;
  enableScrollFade?: boolean;
  hideHeader?: boolean;
}

export function HardwareSection({
  className = "",
  enableScrollFade = false,
  hideHeader = false,
}: HardwareSectionProps) {
  return (
    <section
      id="hardware"
      className={`space-y-6 ${enableScrollFade ? "scroll-fade" : ""} ${className}`}
    >
      {/* Section Title */}
      {!hideHeader && (
        <h2 className="text-2xl font-bold flex items-center gap-2.5 leading-none">
          <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
            <Cpu size={22} className="text-black dark:text-white" />
          </span>
          Hardware & Gear
        </h2>
      )}

      {/* Hardware Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HARDWARE_DATA.map((card) => (
          <div
            key={card.title}
            className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 space-y-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
          >
            {/* Category Header */}
            <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100 pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <span className="text-black dark:text-white inline-flex items-center justify-center shrink-0">
                {card.icon}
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
                  <span className="text-zinc-800 dark:text-zinc-200 text-right leading-relaxed break-keep">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HardwareSection;
