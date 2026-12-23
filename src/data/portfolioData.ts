import type { Locale } from "@/i18n/routing";

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  blogUrl?: string;
}

export interface EducationItem {
  name: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export interface CareerItem {
  name: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface SkillItem {
  name: string;
  iconSlug: string;
  customHex?: string;
  isCustom?: boolean;
  customPath?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: "Code2" | "Boxes" | "Database" | "Cloud" | "Server" | "Wrench";
  skills: SkillItem[];
}

export interface GearItem {
  label: string;
  value: string;
}

export type HardwareTabId =
  | "system"
  | "overclocking"
  | "server"
  | "electronics"
  | "peripherals";

export interface HardwareCategory {
  id: HardwareTabId;
  title: string;
  items: GearItem[];
}

export interface LocalizedPortfolio {
  name: string;
  displayRole: string;
  title: string;
  description: string;
  education: EducationItem[];
  certifications: CertificationItem[];
  careers: CareerItem[];
  projects: ProjectItem[];
  skillCategories: SkillCategory[];
  hardwareCategories: HardwareCategory[];
}

// VS Code & Azure Custom SVG paths (simple-icons v13+ 제외 대응)
export const CUSTOM_ICONS = {
  azure: {
    title: "Azure",
    hex: "0089D6",
    path: "M5.483 21.3H2.4L14.084 2.7h3.084L5.483 21.3zm7.733 0l-3.21-5.116 7.4-8.084h3.084L13.216 21.3z",
  },
  vscode: {
    title: "VS Code",
    hex: "007ACC",
    path: "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.313V3.687a1.5 1.5 0 0 0-.85-1.1zm-6.17 14.544l-7.31-6.666 7.31-6.666v13.332z",
  },
};

const COMMON_SKILLS = {
  language: [
    { name: "TypeScript", iconSlug: "typescript" },
    { name: "Python", iconSlug: "python" },
    { name: "C++", iconSlug: "cplusplus" },
  ],
  framework: [
    { name: "Next.js", iconSlug: "nextdotjs" },
    { name: "React", iconSlug: "react" },
    { name: "NestJS", iconSlug: "nestjs" },
    { name: "Tailwind CSS", iconSlug: "tailwindcss" },
  ],
  database: [
    { name: "Mariadb", iconSlug: "mariadb" },
    { name: "MongoDB", iconSlug: "mongodb" },
    { name: "Prisma", iconSlug: "prisma" },
  ],
  cloud: [
    {
      name: "Azure",
      iconSlug: "azure",
      isCustom: true,
      customHex: CUSTOM_ICONS.azure.hex,
      customPath: CUSTOM_ICONS.azure.path,
    },
    { name: "Cloudflare", iconSlug: "cloudflare" },
  ],
  server: [
    { name: "Proxmox", iconSlug: "proxmox" },
    { name: "Ubuntu", iconSlug: "ubuntu" },
    { name: "Synology", iconSlug: "synology" },
    { name: "Nginx", iconSlug: "nginx" },
    { name: "Docker", iconSlug: "docker" },
  ],
  tools: [
    { name: "Git", iconSlug: "git" },
    { name: "GitHub", iconSlug: "github" },
    {
      name: "VS Code",
      iconSlug: "vscode",
      isCustom: true,
      customHex: CUSTOM_ICONS.vscode.hex,
      customPath: CUSTOM_ICONS.vscode.path,
    },
  ],
};

export const HARDWARE_CATEGORIES: HardwareCategory[] = [
  {
    id: "system",
    title: "System Specs",
    items: [
      { label: "CPU", value: "Intel® Core™ i5-12600K" },
      { label: "M/B", value: "ASUS TUF Gaming Z690-PLUS D4" },
      {
        label: "GPU",
        value: "COLORFUL iGame GeForce RTX 5070Ti ULTRA OC SFF D7 16GB",
      },
      {
        label: "RAM",
        value: "G.SKILL DDR4-3200 CL14 TRIDENT Z 32GB (OC CL18 3800)",
      },
      {
        label: "Storage",
        value:
          "Samsung SSD 970 EVO Plus 500GB / WD_BLACK SN850X 1TB / TOSHIBA MQ04ABF100 1TB",
      },
      { label: "PSU", value: "Seasonic A12-700" },
      { label: "CPU/SYS FAN", value: "3RSYS CSI 240 / ARCTIC P12 PST" },
      { label: "CASE", value: "BRAVOTEC TREZR X9 920T" },
      { label: "OS", value: "Windows 11 Pro" },
    ],
  },
  {
    id: "overclocking",
    title: "Overclocking",
    items: [
      { label: "CPU Power Limit", value: "Unlimited" },
      { label: "RAM Clock", value: "DDR4-3800 MHz (Gear 1 Mode)" },
      { label: "Primary Timings", value: "CL18-18-22-44 2T" },
      { label: "RAM Voltage", value: "1.35V" },
    ],
  },
  {
    id: "server",
    title: "Server Specs",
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
    id: "electronics",
    title: "Personal Electronics",
    items: [
      { label: "Phone", value: "Samsung Galaxy S25 Ultra 512GB" },
      { label: "Earbuds", value: "Apple AirPods Pro Gen 2" },
      { label: "Tablet", value: "Apple iPad Air M2 128GB" },
      { label: "Laptop", value: 'Apple MacBook Pro M3 14" 512GB' },
      { label: "PowerBank", value: "Anker 533 Power Bank" },
    ],
  },
  {
    id: "peripherals",
    title: "Peripherals",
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

export const PORTFOLIO_DATA: Record<Locale, LocalizedPortfolio> = {
  ko: {
    name: "Taegyeong Kim",
    displayRole: "컴퓨터공학 전공 학부생",
    title: "Student of computer science & engineering",
    description:
      "안녕하세요! 대한민국에서 컴퓨터공학을 전공하고 있는 학생 김태경입니다. 현재 대한민국 공군에서 기반통신체계병(전산장비 및 인프라 관리)으로 복무 중이며 서버, 하드웨어 유지보수 & OS 관리, 네트워크 인프라 구축 및 유지보수 등의 업무를 수행하고 있습니다.",
    education: [
      {
        name: "Sahmyook University",
        position: "1학년 수료 (군 휴학 중)",
        startDate: "2024.03",
        endDate: "현재",
        description: "Department of Computer Science and Engineering",
      },
    ],
    certifications: [
      {
        name: "정보처리기능사",
        issuer: "한국산업인력공단",
        date: "2024.09",
      },
      {
        name: "네트워크 관리사 2급",
        issuer: "한국정보통신자격협회",
        date: "2022.12",
      },
      {
        name: "리눅스 마스터 2급",
        issuer: "KAIT 한국정보통신진흥협회",
        date: "2025.01",
      },
    ],
    careers: [
      {
        name: "Republic of Korea Air Force / The 3rd Air And Missile Defense Brigade",
        position: "병장 복무 중",
        startDate: "2025.06",
        endDate: "2027.03",
        description: "기반통신체계운용병(네트워크 관리 및 전술통신 장비 운용)",
      },
    ],
    projects: [
      {
        title: "붕괴:스타레일 정보 검색 디스코드 봇. HERTA-bot",
        description:
          "붕괴: 스타레일 유저 전적 및 캐릭터 육성 정보를 조회할 수 있는 Discord 봇입니다.",
        tags: ["TypeScript", "discord.js", "StarRail.js", "mariadb"],
        githubUrl: "https://github.com/Danielkim5216/herta-bot",
      },
      {
        title: "Predicting wind radius using deep learning",
        description:
          "태풍 기상 데이터를 활용한 강풍 반경(Strong Wind Radius) 예측 모델. 기상 관측 데이터를 입력받아 태풍의 강풍 반경을 예측하는 딥러닝 회귀 모델 구축",
        tags: ["Python", "TensorFlow", "Pandas", "NumPy"],
      },
      {
        title: "IsMyServerOnline",
        description: "개인 홈 서버 및 인프라의 ONLINE/OFFLINE 상태를 실시간 확인하고 알림을 전송하는 도구입니다.",
        tags: ["C++", "discord.js", "netcat"],
        githubUrl: "https://github.com/Danielkim5216/ismyserveronline-status",
      },
      {
        title: "airtimer-ts",
        description:
          "공군 기수별 복무 현황, 계급 진급 정보, 디데이, 24시간제 국방시계를 볼 수 있습니다. 작통단의 국방시계에서 영감을 받았습니다.",
        tags: ["TypeScript", "HTML5", "Vite 8"],
        githubUrl: "https://github.com/danielkim5216/airtimer-ts",
      },
      {
        title: "자작 NAS 구축 및 홈랩 운영",
        description:
          "XPEnology 부트로더 빌드 후 DSM설치. Docker 기반 code-server, moonlight-web,마인크래프트 서버 등 다양한 홈 서비스 운영.",
        tags: ["Linux", "Network", "Shell", "Docker"],
        blogUrl: "https://danielkim5216.tistory.com/37",
      },
    ],
    skillCategories: [
      {
        id: "language",
        title: "Language",
        iconName: "Code2",
        skills: COMMON_SKILLS.language,
      },
      {
        id: "framework",
        title: "Framework",
        iconName: "Boxes",
        skills: COMMON_SKILLS.framework,
      },
      {
        id: "database",
        title: "Database",
        iconName: "Database",
        skills: COMMON_SKILLS.database,
      },
      {
        id: "cloud",
        title: "Cloud",
        iconName: "Cloud",
        skills: COMMON_SKILLS.cloud,
      },
      {
        id: "server",
        title: "Server & Infrastructure",
        iconName: "Server",
        skills: COMMON_SKILLS.server,
      },
      {
        id: "tools",
        title: "Tools & Misc",
        iconName: "Wrench",
        skills: COMMON_SKILLS.tools,
      },
    ],
    hardwareCategories: HARDWARE_CATEGORIES,
  },
  en: {
    name: "Taegyeong Kim",
    displayRole: "Undergraduate Computer Science Student",
    title: "Student of computer science & engineering",
    description:
      "Hello! I am Taegyeong Kim, a Computer Science & Engineering student from South Korea. Currently serving in the Republic of Korea Air Force as an Infrastructure Communications Specialist, managing computer hardware, servers, OS environments, and network infrastructures.",
    education: [
      {
        name: "Sahmyook University",
        position: "Completed 1st Year (On Military Leave)",
        startDate: "2024.03",
        endDate: "Present",
        description: "Department of Computer Science and Engineering",
      },
    ],
    certifications: [
      {
        name: "Craftsman Information Processing",
        issuer: "Human Resources Development Service of Korea",
        date: "2024.09",
      },
      {
        name: "Network Administrator Level 2",
        issuer: "Korea Association of Information & Telecommunication",
        date: "2022.12",
      },
      {
        name: "Linux Master Level 2",
        issuer: "Korea Association for ICT Promotion (KAIT)",
        date: "2025.01",
      },
    ],
    careers: [
      {
        name: "Republic of Korea Air Force / The 3rd Air And Missile Defense Brigade",
        position: "Sergeant (Currently Serving)",
        startDate: "2025.06",
        endDate: "2027.03",
        description:
          "Infrastructure & Communication System Specialist (Network administration and tactical communications equipment operation)",
      },
    ],
    projects: [
      {
        title: "Honkai: Star Rail Info Lookup Discord Bot - HERTA-bot",
        description:
          "A Discord bot for looking up Honkai: Star Rail player stats and character build information.",
        tags: ["TypeScript", "discord.js", "StarRail.js", "mariadb"],
        githubUrl: "https://github.com/Danielkim5216/herta-bot",
      },
      {
        title: "Predicting Wind Radius Using Deep Learning",
        description:
          "A deep learning regression model that predicts the strong wind radius of typhoons using meteorological observation data.",
        tags: ["Python", "TensorFlow", "Pandas", "NumPy"],
      },
      {
        title: "IsMyServerOnline",
        description:
          "A tool that monitors the real-time ONLINE/OFFLINE status of personal home servers and infrastructure and sends notifications.",
        tags: ["C++", "discord.js", "netcat"],
        githubUrl: "https://github.com/Danielkim5216/ismyserveronline-status",
      },
      {
        title: "airtimer-ts",
        description:
          "A web application providing ROK Air Force service progress by enlistment cohort, rank promotion schedules, D-day countdowns, and a 24-hour military clock.",
        tags: ["TypeScript", "HTML5", "Vite 8"],
        githubUrl: "https://github.com/danielkim5216/airtimer-ts",
      },
      {
        title: "Custom NAS Build & Homelab Operation",
        description:
          "Built an XPEnology bootloader to install DSM 7.2, and operated various self-hosted services on Docker including code-server, moonlight-web, and a Minecraft server.",
        tags: ["Linux", "Network", "Shell", "Docker"],
        blogUrl: "https://danielkim5216.tistory.com/37",
      },
    ],
    skillCategories: [
      {
        id: "language",
        title: "Language",
        iconName: "Code2",
        skills: COMMON_SKILLS.language,
      },
      {
        id: "framework",
        title: "Framework",
        iconName: "Boxes",
        skills: COMMON_SKILLS.framework,
      },
      {
        id: "database",
        title: "Database",
        iconName: "Database",
        skills: COMMON_SKILLS.database,
      },
      {
        id: "cloud",
        title: "Cloud",
        iconName: "Cloud",
        skills: COMMON_SKILLS.cloud,
      },
      {
        id: "server",
        title: "Server & Infrastructure",
        iconName: "Server",
        skills: COMMON_SKILLS.server,
      },
      {
        id: "tools",
        title: "Tools & Misc",
        iconName: "Wrench",
        skills: COMMON_SKILLS.tools,
      },
    ],
    hardwareCategories: HARDWARE_CATEGORIES,
  },
  ja: {
    name: "Taegyeong Kim",
    displayRole: "コンピュータ工学専攻 学部生",
    title: "Student of computer science & engineering",
    description:
      "こんにちは！韓国でコンピュータ工学を専攻している学生のキム・テギョンです。現在、大韓民国空軍にて基盤通信体系兵（電算機器およびインフラ管理）として服務中であり、サーバー、ハードウェア保守、OS管理、ネットワークインフラの構築・保守などの業務を担当しています。",
    education: [
      {
        name: "三育大学校 (Sahmyook University)",
        position: "1年次修了（兵役休学中）",
        startDate: "2024.03",
        endDate: "現在",
        description: "コンピュータ工学部 コンピュータ工学専攻",
      },
    ],
    certifications: [
      {
        name: "情報処理技能士",
        issuer: "韓国産業人力公団",
        date: "2024.09",
      },
      {
        name: "ネットワーク管理者 2級",
        issuer: "韓国情報通信資格協会",
        date: "2022.12",
      },
      {
        name: "Linuxマスター 2級",
        issuer: "KAIT 韓国情報通信振興協会",
        date: "2025.01",
      },
    ],
   careers: [
      {
        name: "大韓民国空軍 第3防空誘導弾旅団 (ROKAF / The 3rd Air And Missile Defense Brigade)",
        position: "兵長（服務中）",
        startDate: "2025.06",
        endDate: "2027.03",
        description: "基盤通信体系運用兵（ネットワーク管理および戦術通信装備の運用）",
      },
    ],
    projects: [
      {
        title: "崩壊：スターレイル情報検索Discord Bot - HERTA-bot",
        description:
          "『崩壊：スターレイル』のプレイヤー戦績やキャラクター育成情報を照会できるDiscord Botです。",
        tags: ["TypeScript", "discord.js", "StarRail.js", "mariadb"],
        githubUrl: "https://github.com/Danielkim5216/herta-bot",
      },
      {
        title: "ディープラーニングを用いた台風強風域予測 (Predicting wind radius using deep learning)",
        description:
          "気象観測データを入力として台風の強風半径（Strong Wind Radius）を予測するディープラーニング回帰モデルを構築しました。",
        tags: ["Python", "TensorFlow", "Pandas", "NumPy"],
      },
      {
        title: "IsMyServerOnline",
        description:
          "個人用ホームサーバーおよびインフラのONLINE/OFFLINE状態をリアルタイムで確認し、通知を送信するツールです。",
        tags: ["C++", "discord.js", "netcat"],
        githubUrl: "https://github.com/Danielkim5216/ismyserveronline-status",
      },
      {
        title: "airtimer-ts",
        description:
          "韓国空軍の期数別服務状況、階級昇進情報、D-Day、24時間制の国防時計を提供するWebアプリケーションです。",
        tags: ["TypeScript", "HTML5", "Vite 8"],
        githubUrl: "https://github.com/danielkim5216/airtimer-ts",
      },
      {
        title: "自作NASの構築およびホームラボ運用",
        description:
          "XPEnologyブートローダーのビルドおよびDSM 7.2のインストールを実施。Dockerベースのcode-server、moonlight-web、Minecraftサーバーなど多様なホームサービスを運用しています。",
        tags: ["Linux", "Network", "Shell", "Docker"],
        blogUrl: "https://danielkim5216.tistory.com/37",
      },
    ],
    skillCategories: [
      {
        id: "language",
        title: "Language",
        iconName: "Code2",
        skills: COMMON_SKILLS.language,
      },
      {
        id: "framework",
        title: "Framework",
        iconName: "Boxes",
        skills: COMMON_SKILLS.framework,
      },
      {
        id: "database",
        title: "Database",
        iconName: "Database",
        skills: COMMON_SKILLS.database,
      },
      {
        id: "cloud",
        title: "Cloud",
        iconName: "Cloud",
        skills: COMMON_SKILLS.cloud,
      },
      {
        id: "server",
        title: "Server & Infrastructure",
        iconName: "Server",
        skills: COMMON_SKILLS.server,
      },
      {
        id: "tools",
        title: "Tools & Misc",
        iconName: "Wrench",
        skills: COMMON_SKILLS.tools,
      },
    ],
    hardwareCategories: HARDWARE_CATEGORIES,
  },
};

export function getPortfolioData(locale: Locale): LocalizedPortfolio {
  return PORTFOLIO_DATA[locale] || PORTFOLIO_DATA.ko;
}
