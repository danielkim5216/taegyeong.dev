export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  blogUrl?: string;
}

export const PORTFOLIO_DATA = {
  name: "Taegyeong Kim",
  title: "Student of computer science & engineering",
  description:
    "안녕하세요! 대한민국에서 컴퓨터공학을 전공하고 있는 학생 김태경입니다. 현재 대한민국 공군에서 기반통신체계병(전산장비 및 인프라 관리)으로 복무 중이며 서버, 하드웨어 유지보수 & OS 관리, 네트워크 인프라 구축 및 유지보수 등의 업무를 수행하고 있습니다. ",
  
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
      description: "기반통신체계운용병(네트워크관리)",
    },
  ],

  projects: [
    {
      title: "붕괴:스타레일 정보 검색 디스코드 봇. HERTA-bot",
      description: "herta-bot is discord bot that search user information or character information etc.. of honkai star rail",
      tags: ["TypeScript", "discord.js", "StarRail.js", "mariadb"],
      githubUrl: "https://github.com/Danielkim5216/herta-bot",
    },
    {
      title: "IsMyServerOnline",
      description: "개인서버 ONLINE/OFFLINE 확인툴",
      tags: ["C++", "discord.js", "netcat"],
      githubUrl: "https://github.com/Danielkim5216/ismyserveronline-status",
    },
    {
      title: "airtimer-ts",
      description: "공군 기수별 복무 현황, 계급 진급 정보, 디데이, 24시간제 국방시계를 볼 수 있습니다. 작통단의 국방시계에서 영감을 받았습니다.",
      tags: ["TypeScript", "HTML5", "Vite 8"],
      githubUrl: "https://github.com/danielkim5216/airtimer-ts",
    },
    {
      title: "자작 NAS 구축",
      description: "mshell로 XPEnology부트로더 빌드 후 DSM 7.2 설치. docker로 codeserver , moonlight-web , minecraft server 등 서비스 운영. 하드웨어 사양 : G5400 / 8GB / N2 NAS / ST45SF / WD RED 4TB",
      tags: ["Linux", "Network", "Shell"],
      blogUrl: "https://danielkim5216.tistory.com/37",
    },
  ] as ProjectItem[],
};