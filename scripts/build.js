const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

// Load environment variables from local .env file if it exists
const envPath = path.join(ROOT, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const parts = trimmed.split('=');
      const key = parts[0].trim();
      const value = parts.slice(1).join('=').trim().replace(/^['"]|['"]$/g, '');
      if (key && value) {
        process.env[key] = value;
      }
    }
  });
}

const allLoadedBlogPosts = fs.readdirSync(path.join(ROOT, 'data', 'blog'))
  .filter(file => file.endsWith('.json'))
  .map(file => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'blog', file), 'utf8')));

const projectProseData = { ko: {}, en: {} };
fs.readdirSync(path.join(ROOT, 'data', 'projects'))
  .filter(file => file.endsWith('.json'))
  .forEach(file => {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'projects', file), 'utf8'));
    const id = data.id;
    if (data.ko) projectProseData.ko[id] = data.ko;
    if (data.en) projectProseData.en[id] = data.en;
  });
const worklogData = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'worklog.json'), 'utf8'));
const { computeRecommendations } = require('../src/embeddingHelper');

// Ensure output directories exist for both Korean (ko) and English (en)
const languages = ['ko', 'en'];
languages.forEach(lang => {
  const dirLang = path.join(ROOT, lang);
  const dirBlog = path.join(ROOT, lang, 'blog');
  const dirProjects = path.join(ROOT, lang, 'projects');

  [dirLang, dirBlog, dirProjects].forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
});

// Load template fragments
const headTpl = fs.readFileSync(path.join(ROOT, 'src', 'templates', 'head.html'), 'utf8');
const headerTpl = fs.readFileSync(path.join(ROOT, 'src', 'templates', 'header.html'), 'utf8');
const footerTpl = fs.readFileSync(path.join(ROOT, 'src', 'templates', 'footer.html'), 'utf8');
const noiseTpl = fs.readFileSync(path.join(ROOT, 'src', 'templates', 'noise.html'), 'utf8');

// Projects metadata used in carousel and project grid pages
const projectsMeta = [
  {
    id: 1,
    slug: "capillary-bonding",
    type: "hardware",
    tracks: ["semi"],
    initials: "01",
    image: "/assets/projects/capillary_bonding.png",
    tags: ["OSAT", "Wire-bonding", "SEM", "OriginPro"],
    date: "2026-05-01",
    period: "2026. 05. 01. ~ 2026. 05. 18.",
    ko: {
      title: "Ceramic Capillary Geometry",
      category: "OSAT & 후공정",
      hostname: "Capillary Optimization",
      description: "반도체 와이어 본딩 캐필러리 형상이 First Bond 불량 모드 및 접합 신뢰성에 미치는 기계적 메커니즘을 규명하고 최적 파라미터를 도출합니다."
    },
    en: {
      title: "Ceramic Capillary Geometry",
      category: "OSAT & Packaging",
      hostname: "Capillary Optimization",
      description: "Optimizing wire-bonding capillary geometry variables (IHD, ICAD, ICBA) to minimize first bond defects and short circuits."
    }
  },
  {
    id: 2,
    slug: "packaging-test",
    type: "hardware",
    tracks: ["semi"],
    initials: "02",
    image: "/assets/projects/packaging_test.png",
    tags: ["BGA", "TSV", "SI-PI", "FEM"],
    date: "2026-04-01",
    period: "2026. 04. 01. ~ 2026. 05. 28.",
    ko: {
      title: "Packaging & Test Fundamentals",
      category: "반도체 이론",
      hostname: "Advanced Packaging",
      description: "WLCSP, Flip-Chip, TSV 적층 HBM 이론부터 Warpage 휨 해석 및 SI 임피던스 매칭을 다루는 후공정 종합 엔지니어링 리서치입니다."
    },
    en: {
      title: "Packaging & Test Fundamentals",
      category: "Semiconductor Theory",
      hostname: "Advanced Packaging",
      description: "Comprehensive research covering WLCSP, Flip-Chip, TSV HBM stacking, warpage thermo-structural analysis, and SI impedance matching."
    }
  },
  {
    id: 3,
    slug: "fpga-verilog",
    type: "software",
    tracks: ["semi"],
    initials: "03",
    image: "/assets/projects/fpga_verilog.png",
    tags: ["Verilog", "ModelSim", "FPGA", "Debouncer"],
    date: "2026-03-01",
    period: "2026. 03. 01. ~ 2026. 06. 30.",
    ko: {
      title: "FPGA & Verilog HDL Systems",
      category: "디지털 회로",
      hostname: "Digital Design",
      description: "Altera DE2 Cyclone II 보드 환경에서 버튼 글리치 제거용 Debouncing 및 가변 분주 BCD 카운터를 설계하여 5ns 전파 딜레이를 검증합니다."
    },
    en: {
      title: "FPGA & Verilog HDL Systems",
      category: "Digital Circuits",
      hostname: "Digital Design",
      description: "Designing a switch debouncer and clock-dividing BCD counter on an Altera DE2 Cyclone II board, verifying 5ns gate propagation delays."
    }
  },
  {
    id: 4,
    slug: "euv-photoresist",
    type: "hardware",
    tracks: ["semi"],
    initials: "04",
    image: "/assets/projects/euv_photoresist.png",
    tags: ["EUV", "Photoresist", "FE-SEM", "AFM"],
    date: "2025-11-17",
    period: "2025. 11. 17. ~ 2025. 12. 04.",
    ko: {
      title: "TinNO₃ EUV Photoresist",
      category: "전공정 노광",
      hostname: "Photoresist Innovation",
      description: "나노 스케일 EUV 리소그래피 한계 극복을 위한 무기 주석 옥소 클러스터 기반 PR 감도 향상 및 건식 식각 저항 메커니즘을 탐구합니다."
    },
    en: {
      title: "TinNO₃ EUV Photoresist",
      category: "Front-end Lithography",
      hostname: "Photoresist Innovation",
      description: "Exploring sensitivity improvements and dry etch resistance of tin oxide cluster PRs to push limits in EUV lithography."
    }
  },
  {
    id: 5,
    slug: "spotfire-analytics",
    type: "software",
    tracks: ["semi"],
    initials: "05",
    image: "/assets/projects/spotfire_analytics.png",
    tags: ["TIBCO-Spotfire", "EDA", "Stat-Analysis", "Yield"],
    date: "2025-10-20",
    period: "2025. 10. 20. ~ 2025. 11. 09.",
    ko: {
      title: "Spotfire Process Analytics",
      category: "수율 분석",
      hostname: "Manufacturing Yield",
      description: "반도체 대공정 설비 로그 데이터셋을 Spotfire 시각화 프로파일링하여 전위 및 Defect 발생 유발 파라미터 간 상관관계를 통계적으로 도출합니다."
    },
    en: {
      title: "Spotfire Process Analytics",
      category: "Yield Analytics",
      hostname: "Manufacturing Yield",
      description: "Profiling equipment logs using Spotfire statistical EDA tools to map correlations between parameters and dislocation/defect occurrences."
    }
  },
  {
    id: 6,
    slug: "ac-power-meter",
    type: "hardware",
    tracks: ["semi"],
    initials: "06",
    image: "/assets/projects/ac_power_meter.png",
    tags: ["MCU", "AC-Power", "Sensing", "Hardware"],
    date: "2025-09-01",
    period: "2025. 09. 01. ~ 2025. 12. 31.",
    ko: {
      title: "MCU AC Power Meter",
      category: "임베디드",
      hostname: "AC Power Meter Board",
      description: "Microcontroller 기반 AC 단상 전력 측정 모듈을 구현하여 전류/전압 실시간 센싱 및 전력 계산 텔레메트리 캘리브레이션을 진행합니다."
    },
    en: {
      title: "MCU AC Power Meter",
      category: "Embedded Systems",
      hostname: "AC Power Meter Board",
      description: "Implementing a single-phase AC power sensing module with an MCU, handling real-time voltage/current sensing calibration."
    }
  },
  {
    id: 7,
    slug: "audio-level-meter",
    type: "hardware",
    tracks: ["semi"],
    initials: "07",
    image: "/assets/projects/audio_level_meter.png",
    tags: ["Analog", "Filter-Design", "OP-AMP", "Orcad-Pspice"],
    date: "2025-03-01",
    period: "2025. 03. 01. ~ 2025. 06. 30.",
    ko: {
      title: "3-Band Audio Level Meter",
      category: "아날로그 회로",
      hostname: "Audio Filter Design",
      description: "Sallen-Key 구조 Active Filter 회로를 설계 및 검증하여 오디오 주파수 대역을 3개 밴드로 물리 분할하는 전압 증폭 검출 시스템을 개발합니다."
    },
    en: {
      title: "3-Band Audio Level Meter",
      category: "Analog Circuits",
      hostname: "Audio Filter Design",
      description: "Designing a Sallen-Key Active Filter topology to separate audio frequencies into three bands and capture peak amplitude envelopes."
    }
  },
  {
    id: 8,
    slug: "battery-charger",
    type: "hardware",
    tracks: ["semi"],
    initials: "08",
    image: "/assets/projects/battery_charger.png",
    tags: ["CC-CV", "Power-Electronics", "ADC-Sensing", "Safety-Log"],
    date: "2024-09-01",
    period: "2024. 09. 01. ~ 2024. 12. 31.",
    ko: {
      title: "CC-CV Li-Ion Charger",
      category: "전력 전자",
      hostname: "Smart Charging Module",
      description: "리튬이온 배터리 안전 충전을 위한 CC-CV 전력 토폴로지 제어 보드를 실장하고 ADC 센싱 정밀 리포팅 회로망을 설계 및 캘리브레이션합니다."
    },
    en: {
      title: "CC-CV Li-Ion Charger",
      category: "Power Electronics",
      hostname: "Smart Charging Module",
      description: "Implementing a CC-CV power charging controller board, designing precision ADC sensing lines, and calibrating safety logs."
    }
  },
  {
    id: 9,
    slug: "battery-soc-tester",
    type: "software",
    tracks: ["semi"],
    initials: "09",
    image: "/assets/projects/battery_soc_tester.png",
    tags: ["SOC-Estimation", "OCV-CCV", "Embedded", "Calibration"],
    date: "2024-03-01",
    period: "2024. 03. 01. ~ 2024. 06. 30.",
    ko: {
      title: "Dynamic Battery SOC Tester",
      category: "임베디드",
      hostname: "SOC Battery Tester",
      description: "OCV-CCV 내부 임피던스 동적 오차 보상 수식을 임베디드 펌웨어 상에 적용하여 충전잔량(SOC) 측정 정밀도를 혁신한 계측 툴 개발 프로젝트입니다."
    },
    en: {
      title: "Dynamic Battery SOC Tester",
      category: "Embedded Calibration",
      hostname: "SOC Battery Tester",
      description: "Improving State of Charge (SOC) estimation precision by coding dynamic OCV-CCV impedance compensation curves into MCU firmware."
    }
  },
  {
    id: 10,
    slug: "ito-oled-analysis",
    type: "hardware",
    tracks: ["semi"],
    initials: "10",
    image: "/assets/projects/ito_oled_analysis.png",
    tags: ["OLED", "Thin-Film", "Blade-Coating", "Optoelectronic", "Chart.js"],
    date: "2026-03-01",
    period: "2026. 03. 01. ~ 2026. 06. 30.",
    ko: {
      title: "ITO-based OLED Fabrication",
      category: "반도체 소자 & 공정",
      hostname: "OLED Optoelectronic Analysis",
      description: "ITO 투명 전극 가공, 유기 발광층 Blade Coating 및 열처리를 통해 OLED 소자를 직접 제작하고 J-V-L 전기광학적 성능을 정량 분석한 프로젝트입니다."
    },
    en: {
      title: "ITO-based OLED Fabrication",
      category: "Devices & Process",
      hostname: "OLED Optoelectronic Analysis",
      description: "Fabricating ITO anodes, blade-coating emitting layers, and optimizing thermal annealing to profile J-V-L optoelectronic performance curves."
    }
  },
  {
    id: 11,
    slug: "context-relay",
    type: "software",
    tracks: ["semi", "biz"],
    initials: "11",
    image: "/assets/projects/context_relay.png",
    tags: ["AI-Agent", "Prompt-Eng", "Token-Saving", "Context-Management"],
    date: "2026-06-16",
    period: "2026. 06. 15. ~ 2026. 06. 16.",
    ko: {
      title: "Context Relay System",
      category: "소프트웨어 & AI",
      hostname: "Context Relayer",
      description: "AI 코딩 에이전트 간 세션 전환 시 개발 컨텍스트 유실을 방지하고 활성 토큰 크기를 98% 압축하는 범용 시스템 프롬프트 엔진을 구축합니다."
    },
    en: {
      title: "Context Relay System",
      category: "Software & AI",
      hostname: "Context Relayer",
      description: "Designing a framework-agnostic system prompt configuration to enable zero-loss context handovers and compress active tokens by 98%."
    }
  },
  {
    id: 12,
    slug: "kkomsubuilder-analytics",
    type: "business",
    tracks: ["biz"],
    initials: "12",
    image: "/assets/projects/kkomsubuilder_analytics.png",
    tags: ["Tech-Creator", "Growth", "Meta-Analytics", "Automation"],
    date: "2026-12-18",
    period: "2026. 06. 01. ~ 현재",
    ko: {
      title: "Kkomsubuilder (@kkomsubuilder)",
      category: "크리에이터 & 데이터",
      hostname: "Kkomsubuilder Creator",
      description: "0명에서 팔로워 5,520명+·442개 게시물·누적 도달 252만 회·저장 4.48만 건을 달성한 멀티채널 미디어 운영 및 9개 시리즈 Meta 성과 분석 자동화 프로젝트입니다."
    },
    en: {
      title: "Kkomsubuilder (@kkomsubuilder)",
      category: "Creator & Analytics",
      hostname: "Kkomsubuilder Creator",
      description: "Scaled a multi-channel tech career brand from 0 to 5,520+ followers, 442 posts, 2.52M cumulative reach, and 44.8K saves via automated 9-series Meta analytics."
    }
  },
  {
    id: 13,
    slug: "2001runners-community",
    type: "business",
    tracks: ["biz"],
    initials: "13",
    image: "/assets/projects/2001runners.jpg",
    tags: ["Community", "Brand-Partnership", "BD", "Retention"],
    date: "2026-11-15",
    period: "2024. 03. 01. ~ 현재",
    ko: {
      title: "2001Runners Community & Partnerships",
      category: "커뮤니티 & 파트너십",
      hostname: "2001Runners",
      description: "2001년생 러닝 커뮤니티 총괄 회장으로서 NIKE Gangnam·Onyourmark·카스 라이트·아모레퍼시픽 협업을 성사시키고 재등록률 83.3%를 달성했습니다."
    },
    en: {
      title: "2001Runners Community & Partnerships",
      category: "Community & BD",
      hostname: "2001Runners",
      description: "Led 2001Runners as President, closing partnerships with NIKE Gangnam, Onyourmark, Cass Light, and Amorepacific with an 83.3% member renewal rate."
    }
  },
  {
    id: 14,
    slug: "huam-dong-local",
    type: "business",
    tracks: ["biz"],
    initials: "14",
    image: "/assets/projects/huam_dong.jpg",
    tags: ["Local-Marketing", "Stakeholder-Alignment", "Campaign", "Offline-BD"],
    date: "2025-02-28",
    period: "2024. 02. 01. ~ 2025. 02. 28.",
    ko: {
      title: "후암동 골목상권 활성화 프로젝트",
      category: "로컬 마케팅 & 제휴",
      hostname: "Huam-dong Local",
      description: "상인·주민·유관 단체 소통 창구 구축과 특색 카페 3곳 투어 캠페인으로 전년 대비 SNS 도달율 2,860% 상승 및 재방문율 34%를 기록했습니다."
    },
    en: {
      title: "Huam-dong Local Commerce Revitalization",
      category: "Local Marketing & BD",
      hostname: "Huam-dong Local",
      description: "Aligned local merchants, residents, and partner agencies around a 3-cafe tour campaign, driving +2,860% YoY SNS reach and a 34% revisit rate."
    }
  },
  {
    id: 15,
    slug: "stair-crusher-field-booth",
    type: "field",
    tracks: ["biz"],
    initials: "15",
    image: "/assets/projects/stair_crusher_booth.jpg",
    tags: ["Field-Sales", "Expo-Booth", "User-Onboarding", "Community"],
    date: "2026-12-06",
    period: "2024. 04. 01. ~ 현재",
    ko: {
      title: "계단뿌셔클럽 박람회 부스 & 현장 온보딩",
      category: "현장 소통 & 온보딩",
      hostname: "Stair Crusher Field",
      description: "3년간 접근성 커뮤니티 활동 및 서울공익박람회·팝업 부스 최전선에서 실제 휠체어 이용 당사자 눈높이에 맞춘 1:1 서비스 온보딩을 수행했습니다."
    },
    en: {
      title: "Stair Crusher Expo Booths & User Onboarding",
      category: "Field Sales & Onboarding",
      hostname: "Stair Crusher Field",
      description: "Three years of grassroots accessibility work and frontline Seoul Public Expo booth hosting, guiding wheelchair users through 1:1 mobile onboarding."
    }
  },
  {
    id: 16,
    slug: "field-troubleshooting-manual",
    type: "field",
    tracks: ["biz"],
    initials: "16",
    image: "/assets/projects/field_manual_ops.jpg",
    tags: ["Field-Ops", "SOP-Manual", "Enablement", "Troubleshooting"],
    date: "2023-07-01",
    period: "2022. 01. 01. ~ 2023. 07. 01.",
    ko: {
      title: "현장 급전 트러블슈팅 & 표준 매뉴얼화",
      category: "현장 문제해결 & 표준화",
      hostname: "Field SOP Enablement",
      description: "훈련 중 통신 두절 비상 상황을 급전 회로 독학으로 복구하고, 암묵지를 표준 매뉴얼로 제작해 신규 인원 장비 숙달 기간을 3개월에서 3주로 75% 단축했습니다."
    },
    en: {
      title: "Field Comms Troubleshooting & SOP Manualization",
      category: "Field Ops & Enablement",
      hostname: "Field SOP Enablement",
      description: "Resolved an emergency field power-drop outage and codified tacit diagnostics into a standard playbook, cutting operator ramp-up by 75% (3 months → 3 weeks)."
    }
  },
  {
    id: 17,
    slug: "multi-agent-sheets-automation",
    type: "software",
    tracks: ["biz"],
    initials: "17",
    image: "/assets/projects/multi_agent_sheets.jpg",
    tags: ["Product-Ops", "Google-Sheets-API", "Multi-Agent", "Automation"],
    date: "2026-12-01",
    period: "2026. 04. 01. ~ 2026. 12. 01.",
    ko: {
      title: "Multi-Agent Sheets 운영 & 브리핑 자동화",
      category: "프로덕트 & AI 자동화",
      hostname: "Sheets Ops Engine",
      description: "반복 수기 데이터 입력과 리포트 작성을 줄이기 위해 Google Sheets 양방향 수식 보존 동기화 엔진과 4개 병렬 서브에이전트 브리핑 파이프라인을 구축했습니다."
    },
    en: {
      title: "Multi-Agent Sheets Operations & Briefing Engine",
      category: "Product & AI Automation",
      hostname: "Sheets Ops Engine",
      description: "Built a formula-safe two-way Google Sheets sync engine and 4-subagent parallel briefing pipeline to eliminate manual data entry and reporting."
    }
  }
];

// Translations dictionary for general UI elements
const localeDict = {
  ko: {
    navHomeLabel: "홈",
    navWorkLabel: "실무 기록",
    navBlogLabel: "블로그",
    navProjectsLabel: "프로젝트",
    workTitle: "실무 기록",
    workDesc: "Amkor Technology Korea에서의 DP 공정 및 Customer DRI 실무 흐름, 역량 매트릭스 및 NDA 준수 현장 기록입니다.",
    langSwitchLabel: "EN",
    titleSuffix: " | 오준서",
    backToHome: "← 홈으로 돌아가기",
    backToBlog: "← 블로그 목록으로",
    searchPlaceholder: "글 검색...",
    featuredTitle: "Featured Projects",
    featuredSubtitle: "반도체 전/후공정, 디지털/아날로그 회로설계, 임베디드 핵심 프로젝트 11선",
    viewDetails: "자세히 보기",
    careerTitle: "Career & Education",
    contactTitle: "Contact",
    contactSubtitle: "어떤 연결도 소중히 생각합니다. 언제든 편하게 연락해 주세요.",
    contactBtn: "연락하기",
    blogGreeting: "반도체 전/후공정 기술 연구 및 양산 현장에서 기록하는 엔지니어링 인사이트",
    shareAndCopy: "공유 및 복사",
    copyForLlm: "페이지 복사 (LLM용)",
    shareOnLinkedin: "LinkedIn에 공유",
    sendViaEmail: "이메일로 글 보내기",
    blogLinkText: "블로그 읽기 →",
    blogTitle: "블로그",
    blogDesc: "반도체 공정 및 고객 대응 엔지니어 오준서의 기술 블로그입니다.",
    projectsTitle: "프로젝트",
    projectsDesc: "반도체 전/후공정, 수율 분석, 회로설계 및 임베디드 핵심 수행 프로젝트 목록입니다.",
    filterAll: "전체",
    filterBusiness: "비즈니스 & 커뮤니티",
    filterField: "현장 소통 & 운영",
    filterHardware: "하드웨어",
    filterSoftware: "소프트웨어",
    filterSoftwareAi: "프로덕트 & AI",
    coffeeChatCta: "커피챗 / 협업 문의 →",
    viewWorkLogLink: "실무 흐름·기록 자세히 보기 →",
    viewAllProjects: "전체 프로젝트 보기 →",
    themeToggleTooltip: "화면 테마 변경 (다크/라이트)",
    langSwitchTooltip: "English 버전으로 변경",
    linkedinTooltip: "LinkedIn 프로필 방문",
    emailTooltip: "이메일 보내기",
    websiteTooltip: "동적 포트폴리오 방문",
    githubTooltip: "GitHub 레포지토리 방문",
    instagramTooltip: "꼼수빌더 Instagram 방문",
    notionTooltip: "한 페이지로 구성된 이력서 확인",
    shareTooltip: "글 공유 및 마크다운 복사",
    homeTitle: "오준서 | 전기공학 & 반도체 엔지니어 포트폴리오",
    homeDesc: "광운대학교 전기공학 전공 및 반도체 패키징/테스트 엔지니어 오준서의 학부 핵심 프로젝트 및 기술 블로그 포트폴리오 사이트입니다."
  },
  en: {
    navHomeLabel: "Home",
    navWorkLabel: "Work",
    navBlogLabel: "Blog",
    navProjectsLabel: "Projects",
    workTitle: "Work Log",
    workDesc: "De-identified field engineering workflows, capability matrix, and daily reflections from Amkor Technology Korea.",
    langSwitchLabel: "KO",
    titleSuffix: " | Junseo Oh",
    backToHome: "← Back to Home",
    backToBlog: "← Back to Blog List",
    searchPlaceholder: "Search posts...",
    featuredTitle: "Featured Projects",
    featuredSubtitle: "11 core engineering projects across semiconductor manufacturing, yield analytics, and circuit design.",
    viewDetails: "Read more",
    careerTitle: "Career & Education",
    contactTitle: "Contact",
    contactSubtitle: "I value every connection. Please feel free to reach out anytime.",
    contactBtn: "Get in touch",
    blogGreeting: "Semiconductor process research and practical engineering insights from high-volume manufacturing.",
    shareAndCopy: "Share & Copy",
    copyForLlm: "Copy Page (for LLMs)",
    shareOnLinkedin: "Share on LinkedIn",
    sendViaEmail: "Send via Email",
    blogLinkText: "Read Blog →",
    blogTitle: "Blog",
    blogDesc: "Technical blog of Junseo Oh, a semiconductor process and customer engineer.",
    projectsTitle: "Projects",
    projectsDesc: "Core engineering projects in semiconductor fabrication/packaging, yield analytics, and hardware/software design.",
    filterAll: "All",
    filterBusiness: "Business & Community",
    filterField: "Field & Operations",
    filterHardware: "Hardware",
    filterSoftware: "Software",
    filterSoftwareAi: "Product & AI",
    coffeeChatCta: "Coffee Chat / Inquiry →",
    viewWorkLogLink: "View Field Work Log →",
    viewAllProjects: "View All Projects →",
    themeToggleTooltip: "Toggle Dark/Light Theme",
    langSwitchTooltip: "Switch to Korean",
    linkedinTooltip: "Visit LinkedIn Profile",
    emailTooltip: "Send an Email",
    websiteTooltip: "Visit Dynamic Portfolio",
    githubTooltip: "Visit GitHub Repository",
    instagramTooltip: "Visit Kkomsubuilder Instagram",
    notionTooltip: "View One-Page Resume",
    shareTooltip: "Share & Copy Markdown",
    homeTitle: "Junseo Oh | Electrical Engineering & Semiconductor Packaging Portfolio",
    homeDesc: "Personal engineering portfolio and technical blog of Junseo Oh, an Electrical Engineering student and incoming Packaging & Test engineer."
  }
};

// Track-specific locale overrides for /biz/ (Startup / Customer-Facing Track)
const bizLocaleOverrides = {
  ko: {
    homeTitle: "오준서 | Customer-Facing Engineer & Builder",
    homeDesc: "공학 기반의 기술 이해도로 고객과 현장을 연결하는 오준서의 비즈니스·커뮤니티·프로덕트 포트폴리오입니다.",
    blogGreeting: "고객 접점 실행, 커뮤니티 운영, 콘텐츠 그로스 및 현장 문제 해결 기록",
    blogDesc: "고객 대응, 커뮤니티 빌딩, 데이터 기반 콘텐츠 성장 인사이트 블로그입니다.",
    projectsDesc: "커뮤니티·브랜드 파트너십, 오가닉 콘텐츠 그로스, 로컬 마케팅 및 공학 기반 실행 프로젝트 목록입니다."
  },
  en: {
    homeTitle: "Junseo Oh | Customer-Facing Engineer & Builder",
    homeDesc: "Portfolio of Junseo Oh — bridging engineering depth with customer-facing execution across BD, Technical Sales, Field Engineering, Community, and Product.",
    blogGreeting: "Field notes on customer-facing execution, community building, organic growth, and technical problem solving.",
    blogDesc: "Insights on customer coordination, community operations, and data-driven content growth.",
    projectsDesc: "Selected projects spanning community partnerships, organic content growth, local campaigns, and hands-on engineering."
  }
};

// Home content details per track (semi = Root Semiconductor Track, biz = /biz/ Startup & Customer-Facing Track)
const homeContentByTrack = {
  semi: {
    ko: {
      title: "오준서",
      location: "대한민국 서울",
      bio: `
        <p>
          안녕하세요. 광운대학교에서 전기공학을 전공하고 있으며, 반도체 전/후공정 양산 수율 개선 및 공정 최적화에 집중하고 있는 엔지니어 오준서입니다.
          2026년 7월부터 글로벌 OSAT 기업 <strong>앰코테크놀로지 코리아(Amkor Technology Korea)</strong> 기술1팀에서 Die Preparation 공정 엔지니어를 거쳐, 현재 Customer Engineer로 근무하고 있습니다.
        </p>
        <br>
        <p>
          본 포트폴리오는 반도체 패키징·소자 공정, Spotfire 수율 데이터 분석, 디지털·아날로그 회로설계까지 직접 수행한 11개 핵심 엔지니어링 프로젝트를 담고 있습니다.
          세부 분석 데이터, SEM 비교표, 설계 시뮬레이션 결과는 <a href="/ko/projects/" style="color: var(--accent-color); font-weight: 500;">프로젝트 탭</a>에서 확인하실 수 있습니다.
        </p>
      `,
      timeline: `
        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://amkor.com" target="_blank" rel="noopener noreferrer" class="item-title-link">Amkor Technology Korea</a>
              <span class="status-badge">OSAT</span>
            </div>
            <span class="item-date-text">2026.07.27 ~ 현재</span>
          </div>
          <p class="item-role-subtitle">Customer Engineer (2026.10 ~ 현재) · DP Process Engineer (2026.07 ~ 2026.10)</p>
          <p class="item-description">
            글로벌 고객사 디바이스의 NPI~MP 전환 품질·수율 및 기술 이슈를 조율하는 Customer Engineer로 근무하고 있습니다. 이전 3개월간 DP 공정 엔지니어로 WBG, WM, UV Laser Grooving, Blade Sawing, Pick and Place 단위 공정의 파라미터 최적화, DOE 및 OCAP 표준화를 수행했습니다.
          </p>
          <a href="/ko/work/" class="timeline-work-link">실무 흐름·기록 자세히 보기 →</a>
        </div>

        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://www.kw.ac.kr" target="_blank" rel="noopener noreferrer" class="item-title-link">광운대학교 (Kwangwoon University)</a>
              <span class="status-badge">학사 (B.S.)</span>
            </div>
            <span class="item-date-text">2020.03 ~ 2027.02 (졸업 예정)</span>
          </div>
          <p class="item-role-subtitle">전기공학과 학사</p>
          <p class="item-description">
            전기공학을 전공하며 반도체 소자 제작(ITO OLED), 패키징·테스트 공정 메커니즘, Spotfire 수율 분석, FPGA Verilog 논리 설계 및 하드웨어 회로 검증을 수행했습니다.
          </p>
        </div>
      `
    },
    en: {
      title: "JUNSEO OH",
      location: "Seoul, South Korea",
      bio: `
        <p>
          Hello, I am Junseo Oh, an Electrical Engineering senior at Kwangwoon University focused on semiconductor process engineering, yield optimization, and hardware verification.
          Since July 2026, I have been working at <strong>Amkor Technology Korea</strong>, progressing from Die Preparation Process Engineer to Customer Engineer.
        </p>
        <br>
        <p>
          This portfolio documents 11 core engineering projects spanning semiconductor packaging, device fabrication, Spotfire yield analytics, and digital/analog circuit design.
          Detailed experimental data, SEM analyses, and waveforms are available in the <a href="/en/projects/" style="color: var(--accent-color); font-weight: 500;">Projects tab</a>.
        </p>
      `,
      timeline: `
        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://amkor.com" target="_blank" rel="noopener noreferrer" class="item-title-link">Amkor Technology Korea</a>
              <span class="status-badge">OSAT</span>
            </div>
            <span class="item-date-text">2026.07.27 ~ Present</span>
          </div>
          <p class="item-role-subtitle">Customer Engineer (2026.10 ~ Present) · DP Process Engineer (2026.07 ~ 2026.10)</p>
          <p class="item-description">
            Managing quality, yield, and technical coordination for a global client device transitioning from NPI to mass production. Previously led unit-process parameter optimization, DOE execution, and OCAP documentation across WBG, WM, UV Laser Grooving, Blade Sawing, and Pick and Place.
          </p>
          <a href="/en/work/" class="timeline-work-link">View Field Work Log →</a>
        </div>

        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://www.kw.ac.kr" target="_blank" rel="noopener noreferrer" class="item-title-link">Kwangwoon University</a>
              <span class="status-badge">B.S.</span>
            </div>
            <span class="item-date-text">2020.03 ~ 2027.02 (Candidate)</span>
          </div>
          <p class="item-role-subtitle">B.S. in Electrical Engineering</p>
          <p class="item-description">
            Majored in Electrical Engineering with hands-on research in ITO-based OLED fabrication, semiconductor packaging & test, Spotfire yield analytics, and FPGA Verilog digital systems.
          </p>
        </div>
      `
    }
  },
  biz: {
    ko: {
      title: "오준서",
      location: "대한민국 서울",
      bio: `
        <p>
          안녕하세요. <strong>앰코테크놀로지 코리아</strong>에서 Customer DRI Engineer로 일하고 있는 오준서입니다. 하는 일은 Project Manager와 유사합니다.
          하나의 디바이스를 리딩하며 글로벌 고객사와 공정 엔지니어 사이에서 요구사항과 불량 이슈를 조율하고 있습니다.
        </p>
        <br>
        <p>
          회사 밖에서는 5,520명+ 팔로워 채널 <strong>@kkomsubuilder</strong> 누적 도달 252만 회·저장 4.48만 건을 키우고, 러닝 커뮤니티 <strong>2001Runners</strong>를 총괄하며 NIKE Gangnam·Onyourmark·카스 라이트·아모레퍼시픽과 브랜드 파트너십을 맺어왔습니다.
          공학 기반의 기술 이해도를 바탕으로 현장을 뛰며 고객과 제품을 직접 연결하는 <strong>BD · Technical Sales · Field Engineering · PM · Community</strong> 커리어를 만들어가고 있습니다.
          주요 실행 프로젝트는 <a href="/ko/projects/" style="color: var(--accent-color); font-weight: 500;">프로젝트 탭</a>에서 보실 수 있습니다.
        </p>
      `,
      timeline: `
        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://amkor.com" target="_blank" rel="noopener noreferrer" class="item-title-link">Amkor Technology Korea</a>
              <span class="status-badge">Customer DRI</span>
            </div>
            <span class="item-date-text">2026.07.27 ~ 현재</span>
          </div>
          <p class="item-role-subtitle">Customer DRI Engineer (2026.10 ~ 현재) · DP Process Engineer (2026.07 ~ 2026.10)</p>
          <p class="item-description">
            글로벌 고객사를 직접 상대하며 공장에서 생산되는 디바이스의 품질과 수율을 책임지고 있습니다. 고객 요청을 Action Item으로 쪼개 엔지니어들에게 분배·관리하고, 해외 고객 감사 클린룸 영어 브리핑과 불량 재현 테스트 조율을 수행했습니다.
          </p>
          <a href="/ko/work/" class="timeline-work-link">실무 흐름·기록 자세히 보기 →</a>
        </div>

        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <span class="item-title-link">2001Runners</span>
              <span class="status-badge">Community</span>
            </div>
            <span class="item-date-text">2024.03 ~ 현재</span>
          </div>
          <p class="item-role-subtitle">총괄 회장 · 커뮤니티 운영 및 브랜드 파트너십</p>
          <p class="item-description">
            NIKE Gangnam, Onyourmark, 카스 라이트, 아모레퍼시픽 브랜드 협업·협찬을 직접 제안해 체결하고, 게스트 전환 퍼널 표준화로 정규 회원 재등록률 83.3% 및 연간 60명+ 신규 게스트 유입을 달성했습니다.
          </p>
        </div>

        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://www.kw.ac.kr" target="_blank" rel="noopener noreferrer" class="item-title-link">광운대학교 (Kwangwoon University)</a>
              <span class="status-badge">학사 (B.S.)</span>
            </div>
            <span class="item-date-text">2020.03 ~ 2027.02 (졸업 예정)</span>
          </div>
          <p class="item-role-subtitle">전기공학과 학사</p>
          <p class="item-description">
            전기공학 전공 기반의 공학적 문제 해결력을 다지며, 현장의 문제를 데이터와 자동화 워크플로우로 구조화해 해결하는 기술 기초를 쌓았습니다.
          </p>
        </div>
      `
    },
    en: {
      title: "JUNSEO OH",
      location: "Seoul, South Korea",
      bio: `
        <p>
          Hello, I am Junseo Oh, currently working as a Customer DRI Engineer at <strong>Amkor Technology Korea</strong>—a role closely aligned with technical Project Management.
          I lead coordination for a client device, aligning global customer requirements and quality actions with fab process engineers.
        </p>
        <br>
        <p>
          Outside work, I grew <strong>@kkomsubuilder</strong> from 0 to 5,520+ followers (2.52M cumulative reach, 44.8K saves across 442 posts) and lead <strong>2001Runners</strong>, closing brand partnerships with NIKE Gangnam, Onyourmark, Cass Light, and Amorepacific.
          Combining engineering fluency with hands-on customer execution, I focus on <strong>BD, Technical Sales, Field Engineering, PM, and Community</strong> roles.
          Browse my selected execution cases in the <a href="/en/projects/" style="color: var(--accent-color); font-weight: 500;">Projects tab</a>.
        </p>
      `,
      timeline: `
        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://amkor.com" target="_blank" rel="noopener noreferrer" class="item-title-link">Amkor Technology Korea</a>
              <span class="status-badge">Customer DRI</span>
            </div>
            <span class="item-date-text">2026.07.27 ~ Present</span>
          </div>
          <p class="item-role-subtitle">Customer DRI Engineer (2026.10 ~ Present) · DP Process Engineer (2026.07 ~ 2026.10)</p>
          <p class="item-description">
            Direct customer point of contact responsible for quality and yield on an assigned production device. Break down customer requests into engineering action items, coordinate failure reproduction tests, and deliver English technical briefings during global client audits.
          </p>
          <a href="/en/work/" class="timeline-work-link">View Field Work Log →</a>
        </div>

        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <span class="item-title-link">2001Runners</span>
              <span class="status-badge">Community</span>
            </div>
            <span class="item-date-text">2024.03 ~ Present</span>
          </div>
          <p class="item-role-subtitle">President · Community Operations & Brand Partnerships</p>
          <p class="item-description">
            Pitched and closed sponsorships with NIKE Gangnam, Onyourmark, Cass Light, and Amorepacific. Standardized guest-to-member onboarding funnels to achieve an 83.3% renewal rate and 60+ annual new guests.
          </p>
        </div>

        <div class="list-item">
          <div class="item-header-row">
            <div class="item-title-badge">
              <a href="https://www.kw.ac.kr" target="_blank" rel="noopener noreferrer" class="item-title-link">Kwangwoon University</a>
              <span class="status-badge">B.S.</span>
            </div>
            <span class="item-date-text">2020.03 ~ 2027.02 (Candidate)</span>
          </div>
          <p class="item-role-subtitle">B.S. in Electrical Engineering</p>
          <p class="item-description">
            Built a grounded engineering mindset in Electrical Engineering—translating technical mechanisms, data analytics, and AI workflow automation into practical execution.
          </p>
        </div>
      `
    }
  }
};

// Unified dynamic page compiler
function compilePage(content, title, description, activeNav, lang = 'ko', depth = 1, overrideLangSwitchHref = null, ogImage = null, trackPrefix = '', isDetail = false, pagePathSuffix = 'index.html') {
  const relPath = '../'.repeat(depth);
  const locale = trackPrefix === 'biz/'
    ? { ...localeDict[lang], ...bizLocaleOverrides[lang] }
    : localeDict[lang];

  // Resolve absolute Open Graph image URL (branded default OG card instead of generic stock photo)
  const defaultOgImage = 'https://junseo.site/assets/og_default.jpg';
  let resolvedOgImage = defaultOgImage;
  if (ogImage) {
    if (ogImage.startsWith('http://') || ogImage.startsWith('https://')) {
      resolvedOgImage = ogImage;
    } else {
      resolvedOgImage = `https://junseo.site${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;
    }
  }

  // Build canonical, hreflang, and JSON-LD structured data
  const canonicalUrl = `https://junseo.site/${trackPrefix}${lang}/${pagePathSuffix}`;
  const koAltUrl = `https://junseo.site/${trackPrefix}ko/${pagePathSuffix}`;
  const enAltUrl = `https://junseo.site/${trackPrefix}en/${pagePathSuffix}`;
  const jsonLd = activeNav === 'home'
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": lang === 'ko' ? "오준서 (Junseo Oh)" : "Junseo Oh",
        "url": canonicalUrl,
        "jobTitle": trackPrefix === 'biz/' ? "Customer DRI Engineer & Builder" : "Semiconductor Process & Customer Engineer",
        "worksFor": { "@type": "Organization", "name": "Amkor Technology Korea" },
        "alumniOf": { "@type": "CollegeOrUniversity", "name": "Kwangwoon University" },
        "sameAs": [
          "https://www.linkedin.com/in/junseokorea",
          "https://github.com/oasunryo/portfolio-website"
        ]
      }
    : {
        "@context": "https://schema.org",
        "@type": isDetail ? "TechArticle" : "CollectionPage",
        "headline": title,
        "description": description,
        "image": resolvedOgImage,
        "url": canonicalUrl,
        "inLanguage": lang,
        "author": { "@type": "Person", "name": "Junseo Oh" }
      };

  const seoExtra = [
    `<link rel="canonical" href="${canonicalUrl}">`,
    `<link rel="alternate" hreflang="ko" href="${koAltUrl}">`,
    `<link rel="alternate" hreflang="en" href="${enAltUrl}">`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  ].join('\n');

  // Dynamic template translations
  let head = headTpl
    .replace('href="/index.css"', `href="${relPath}index.css"`)
    .replace('href="/logo/favicon.svg?v=1.0.1"', `href="${relPath}logo/favicon.svg?v=1.0.1"`)
    .replace('href="/logo/favicon-32x32.png?v=1.0.1"', `href="${relPath}logo/favicon-32x32.png?v=1.0.1"`)
    .replace('href="/logo/apple-touch-icon.png?v=1.0.1"', `href="${relPath}logo/apple-touch-icon.png?v=1.0.1"`)
    .replace('href="/site.webmanifest"', `href="${relPath}site.webmanifest"`)
    .replace(/{{title}}/g, title)
    .replace(/{{description}}/g, description)
    .replace(/{{ogImage}}/g, resolvedOgImage)
    .replace('{{seoExtra}}', seoExtra);
  
  // Parameterize Header navigation links
  const targetOppositeLang = (lang === 'ko') ? 'en' : 'ko';
  let switchTargetUrl = `./index.html`; // default fallback
  
  // Derive opposite language page target path
  if (overrideLangSwitchHref) {
    switchTargetUrl = overrideLangSwitchHref;
  } else if (activeNav === 'home') {
    switchTargetUrl = `${relPath}${trackPrefix}${targetOppositeLang}/index.html`;
  } else if (activeNav === 'work') {
    switchTargetUrl = `${relPath}${trackPrefix}${targetOppositeLang}/work/index.html`;
  } else if (activeNav === 'blog') {
    switchTargetUrl = `${relPath}${trackPrefix}${targetOppositeLang}/blog/index.html`;
  } else if (activeNav === 'projects') {
    switchTargetUrl = `${relPath}${trackPrefix}${targetOppositeLang}/projects/index.html`;
  }

  let header = headerTpl
    .replace('{{navHomeHref}}', `${relPath}${trackPrefix}${lang}/index.html`)
    .replace('{{navHomeLabel}}', locale.navHomeLabel)
    .replace('{{navWorkHref}}', `${relPath}${trackPrefix}${lang}/work/index.html`)
    .replace('{{navWorkLabel}}', locale.navWorkLabel)
    .replace('{{navBlogHref}}', `${relPath}${trackPrefix}${lang}/blog/index.html`)
    .replace('{{navBlogLabel}}', locale.navBlogLabel)
    .replace('{{navProjectsHref}}', `${relPath}${trackPrefix}${lang}/projects/index.html`)
    .replace('{{navProjectsLabel}}', locale.navProjectsLabel)
    .replace('{{langSwitchHref}}', switchTargetUrl)
    .replace('{{langSwitchLabel}}', locale.langSwitchLabel)
    .replace(/{{themeToggleTooltip}}/g, locale.themeToggleTooltip)
    .replace(/{{langSwitchTooltip}}/g, locale.langSwitchTooltip);

  const copyrightBase = lang === 'ko'
    ? '© 2026 오준서 (Junseo Oh). All rights reserved.'
    : '© 2026 Junseo Oh. All rights reserved.';
  const trackSwitchHtml = trackPrefix === 'biz/'
    ? `<a href="${relPath}${lang}/index.html" class="footer-track-switch" aria-label="Semiconductor Portfolio">Semiconductor</a>`
    : `<a href="${relPath}biz/${lang}/index.html" class="footer-track-switch" aria-label="Field & Builder Portfolio">Field &amp; Builder</a>`;
  const copyrightText = `${copyrightBase} <span class="footer-track-sep">·</span> ${trackSwitchHtml}`;

  let footer = footerTpl
    .replace('{{copyright}}', copyrightText)
    .replace('src="/main.js"', `src="${relPath}main.js"`);

  // Mark active nav link
  if (activeNav) {
    header = header.replace(`id="nav-${activeNav}" class="nav-link"`, `id="nav-${activeNav}" class="nav-link active"`);
  }

  // Resolve root paths in contents dynamically
  let resolvedContent = content
    .replace(/href="\/ko\/"/g, `href="${relPath}${trackPrefix}ko/index.html"`)
    .replace(/href="\/ko\/work\/"/g, `href="${relPath}${trackPrefix}ko/work/index.html"`)
    .replace(/href="\/ko\/blog\/"/g, `href="${relPath}${trackPrefix}ko/blog/index.html"`)
    .replace(/href="\/ko\/projects\/"/g, `href="${relPath}${trackPrefix}ko/projects/index.html"`)
    .replace(/href="\/en\/"/g, `href="${relPath}${trackPrefix}en/index.html"`)
    .replace(/href="\/en\/work\/"/g, `href="${relPath}${trackPrefix}en/work/index.html"`)
    .replace(/href="\/en\/blog\/"/g, `href="${relPath}${trackPrefix}en/blog/index.html"`)
    .replace(/href="\/en\/projects\/"/g, `href="${relPath}${trackPrefix}en/projects/index.html"`);

  if (trackPrefix) {
    resolvedContent = resolvedContent.replace(/src="\.\.\/\.\.\/\.\.\/assets\//g, `src="${relPath}assets/`);
  }

  const mainClass = isDetail ? 'max-w-5xl' : 'max-w-2xl';

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  ${head}
</head>
<body class="antialiased flex flex-col min-h-screen">
  ${noiseTpl}
  ${header}
  <main class="w-full ${mainClass} mx-auto px-6 pt-24 pb-12 flex-grow">
    ${resolvedContent}
  </main>
  ${footer}
</body>
</html>`;
}

// Calculate estimated reading time
function calculateReadingTime(content, lang) {
  const text = content.replace(/<[^>]*>/g, ' ');
  if (lang === 'ko') {
    const chars = text.replace(/\s/g, '').length;
    const minutes = Math.max(1, Math.ceil(chars / 500));
    return minutes;
  } else {
    const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return minutes;
  }
}

// Generate Table of Contents (TOC) and inject heading IDs
function generateTocAndProcessContent(content, lang) {
  let tocItems = [];
  let index = 0;
  
  const processedContent = content.replace(/<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, text) => {
    let id = `toc-heading-${index++}`;
    const idMatch = attrs.match(/id="([^"]*)"/i);
    if (idMatch) {
      id = idMatch[1];
    } else {
      attrs = `${attrs} id="${id}"`.trim();
    }
    
    const cleanText = text.replace(/<[^>]*>/g, '').trim();
    
    tocItems.push({
      tag: tag.toLowerCase(),
      id: id,
      text: cleanText
    });
    
    return `<${tag} ${attrs}>${text}</${tag}>`;
  });
  
  if (tocItems.length === 0) {
    return { content: processedContent, tocHtml: '' };
  }
  
  let tocHtml = `<nav class="toc-sidebar-container" aria-label="Table of Contents">`;
  tocHtml += `<div class="toc-title">${lang === 'ko' ? '목차' : 'Table of Contents'}</div>`;
  tocHtml += `<ul class="toc-list">`;
  
  tocItems.forEach(item => {
    const indentClass = item.tag === 'h3' ? 'toc-indent' : '';
    tocHtml += `<li class="toc-item ${indentClass}"><a href="#${item.id}" class="toc-link" data-heading-id="${item.id}">${item.text}</a></li>`;
  });
  
  tocHtml += `</ul>`;
  tocHtml += `</nav>`;
  
  return { content: processedContent, tocHtml: tocHtml };
}

// 1. Root index.html redirector (redirects directly to Korean version)
const rootIndexContent = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <link rel="icon" type="image/svg+xml" href="./logo/favicon.svg?v=1.0.1">
  <link rel="alternate icon" type="image/png" href="./logo/favicon-32x32.png?v=1.0.1">
  <link rel="apple-touch-icon" sizes="180x180" href="./logo/apple-touch-icon.png?v=1.0.1">
  <link rel="manifest" href="./site.webmanifest">
  <meta name="theme-color" content="#c2410c">
  <meta http-equiv="refresh" content="0; url=./ko/index.html">
  <script>window.location.replace("./ko/index.html");</script>
</head>
<body>
</body>
</html>`;
fs.writeFileSync(path.join(ROOT, 'index.html'), rootIndexContent);
console.log('Generated /index.html');

let globalAllBlogPosts = [];

async function buildAll() {
  const allBlogPosts = [...allLoadedBlogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
  globalAllBlogPosts = allBlogPosts;

  const allItems = [];
  allBlogPosts.forEach(post => {
    ['ko', 'en'].forEach(lang => {
      const langData = post[lang];
      if (langData) {
        allItems.push({
          slug: post.slug,
          title: langData.title,
          category: post.category || '',
          description: langData.description || '',
          content: (langData.content || '').replace(/<[^>]*>/g, ' '),
          date: post.date,
          lang: lang,
          type: 'blog'
        });
      }
    });
  });

  projectsMeta.forEach(proj => {
    ['ko', 'en'].forEach(lang => {
      const langData = proj[lang];
      const proseData = projectProseData[lang] && projectProseData[lang][proj.id];
      const content = proseData ? (proseData.prose || '') : '';
      if (langData) {
        allItems.push({
          slug: proj.slug,
          title: langData.title,
          category: langData.category || '',
          description: langData.description || '',
          content: content.replace(/<[^>]*>/g, ' '),
          date: proj.date,
          lang: lang,
          type: 'project'
        });
      }
    });
  });

  console.log("🧠 Calculating content semantic similarities via Gemini Embeddings...");
  const recommendationsMap = await computeRecommendations(allItems);

  // Generate /biz/index.html redirect to /biz/ko/index.html
  const bizDir = path.join(ROOT, 'biz');
  if (!fs.existsSync(bizDir)) fs.mkdirSync(bizDir, { recursive: true });
  const bizRootIndex = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>오준서 | Customer-Facing Engineer & Builder</title>
  <meta name="description" content="공학 기반의 기술 이해도로 고객과 현장을 연결하는 오준서의 비즈니스·커뮤니티·프로덕트 포트폴리오입니다.">
  <link rel="icon" type="image/svg+xml" href="../logo/favicon.svg?v=1.0.1">
  <link rel="icon" type="image/png" sizes="32x32" href="../logo/favicon-32x32.png?v=1.0.1">
  <link rel="apple-touch-icon" sizes="180x180" href="../logo/apple-touch-icon.png?v=1.0.1">
  <link rel="manifest" href="../site.webmanifest">
  <meta http-equiv="refresh" content="0; url=./ko/index.html">
  <script>window.location.replace('./ko/index.html');</script>
</head>
<body>
  <p>Redirecting to <a href="./ko/index.html">Korean portfolio</a>...</p>
</body>
</html>`;
  fs.writeFileSync(path.join(bizDir, 'index.html'), bizRootIndex);
  console.log('Generated /biz/index.html');

  const trackConfigs = [
    {
      id: 'semi',
      prefix: '',
      depthOffset: 0,
      dirRoot: ROOT,
      projects: projectsMeta.filter(p => !p.tracks || p.tracks.includes('semi')),
      posts: allBlogPosts.filter(p => Array.isArray(p.tracks) ? p.tracks.includes('semi') : true)
    },
    {
      id: 'biz',
      prefix: 'biz/',
      depthOffset: 1,
      dirRoot: bizDir,
      projects: [12, 13, 14, 15, 16, 11, 17]
        .map(id => projectsMeta.find(p => p.id === id))
        .filter(Boolean),
      posts: allBlogPosts.filter(p => Array.isArray(p.tracks) ? p.tracks.includes('biz') : ['Career', 'Insight', 'Architecture'].includes(p.category))
    }
  ];

  // Build all localized pages for both tracks (semi + biz) and both languages (ko + en)
  trackConfigs.forEach(track => {
  const trackPrefix = track.prefix;
  const depthOffset = track.depthOffset;
  const trackProjects = track.projects;
  const trackPosts = track.posts;
  const trackPostSlugSet = new Set(trackPosts.map(p => p.slug));
  const trackProjectSlugSet = new Set(trackProjects.map(p => p.slug));

  languages.forEach(lang => {
  const locale = track.id === 'biz'
    ? { ...localeDict[lang], ...bizLocaleOverrides[lang] }
    : localeDict[lang];
  const homeData = homeContentByTrack[track.id][lang];
  const dirLang = path.join(track.dirRoot, lang);
  const dirWork = path.join(track.dirRoot, lang, 'work');
  const dirBlog = path.join(track.dirRoot, lang, 'blog');
  const dirProjects = path.join(track.dirRoot, lang, 'projects');

  [dirLang, dirWork, dirBlog, dirProjects].forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // 2. Home Page (/ko/index.html or /en/index.html)
  const featuredIds = track.id === 'biz' ? [12, 13, 14] : [1, 5, 10];
  const featuredCardsHtml = featuredIds
    .map(id => trackProjects.find(p => p.id === id))
    .filter(Boolean)
    .map(p => {
      const t = p[lang];
      return `
      <a href="./projects/${p.slug}/index.html" class="home-featured-card">
        <span class="home-featured-cat">${t.category}</span>
        <h3 class="home-featured-title">${t.title}</h3>
        <p class="home-featured-desc">${t.description}</p>
      </a>`;
    }).join('\n');

  const instagramIconHtml = track.id === 'biz'
    ? `<a href="https://www.instagram.com/kkomsubuilder/" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="Instagram" data-tooltip="${locale.instagramTooltip}">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
      </a>`
    : '';

  const rightCtaHtml = track.id === 'biz'
    ? `<div style="display: flex; align-items: center; gap: 0.85rem; flex-wrap: wrap;">
        <a href="mailto:junseo.oh.kr@gmail.com?subject=${encodeURIComponent(lang === 'ko' ? '[커피챗/협업 문의] 오준서 님께' : '[Coffee Chat / Inquiry] Hello Junseo')}" class="coffee-cta-btn">${locale.coffeeChatCta}</a>
        <a href="./blog/index.html" class="blog-text-link">${locale.blogLinkText}</a>
      </div>`
    : `<a href="./blog/index.html" class="blog-text-link">${locale.blogLinkText}</a>`;

  const homeContent = `
<section class="flex flex-col gap-6 pt-6 md:pt-12">
  <h1 class="name-title">${homeData.title}</h1>
  <div class="meta-info-row">
    <span class="inline-flex items-center gap-1.5">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      <span>${homeData.location}</span>
    </span>
  </div>
  
  <div class="intro-paragraph">
    ${homeData.bio}
  </div>

  <div class="social-row-container">
    <div class="social-icons-group">
      <a href="https://www.linkedin.com/in/junseokorea" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="LinkedIn" data-tooltip="${locale.linkedinTooltip}">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
      </a>
      <a href="mailto:junseo.oh.kr@gmail.com" class="social-icon-link" aria-label="Email" data-tooltip="${locale.emailTooltip}">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
      </a>
      <a href="https://github.com/oasunryo/portfolio-website" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="GitHub" data-tooltip="${locale.githubTooltip}">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
      </a>
      ${instagramIconHtml}
      <a href="https://oasunryo.notion.site/onepage-portfolio" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="Notion" data-tooltip="${locale.notionTooltip}">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/></svg>
      </a>
    </div>
    ${rightCtaHtml}
  </div>
</section>

<section class="space-y-4" style="margin-top: 3.25rem;">
  <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.9rem;">
    <h2 class="section-title" style="margin-bottom: 0;">${locale.featuredTitle}</h2>
    <a href="./projects/index.html" class="blog-text-link" style="font-size: 0.85rem;">${locale.viewAllProjects}</a>
  </div>
  <div class="home-featured-grid">
    ${featuredCardsHtml}
  </div>
</section>

<section class="space-y-6" style="margin-top: 3.5rem;">
  <h2 class="section-title">${locale.careerTitle}</h2>
  <div class="list-container">
    ${homeData.timeline}
  </div>
</section>
`;

  fs.writeFileSync(path.join(dirLang, 'index.html'), compilePage(homeContent, locale.homeTitle, locale.homeDesc, 'home', lang, 1 + depthOffset, null, null, trackPrefix, false, 'index.html'));
  console.log(`Generated /${trackPrefix}${lang}/index.html`);

  // 2.5. Work Log Page (/{trackPrefix}{lang}/work/index.html)
  const roleCardsHtml = worklogData.roleProgression.map(r => {
    const t = r[lang];
    return `
      <div class="role-flow-card ${r.active ? 'active' : ''}">
        <div class="role-flow-top">
          <span class="role-stage-pill">${r.stage}</span>
          <span class="role-period-text">${r.period}</span>
        </div>
        <div class="role-flow-title">${t.role}</div>
        <div class="role-flow-scope">${t.scope}</div>
        <p class="role-flow-summary">${t.summary}</p>
      </div>
    `;
  }).join('\n');

  const orderedWorkflowKeys = track.id === 'biz'
    ? ['customerDri', 'dpProcess']
    : ['dpProcess', 'customerDri'];

  const workflowsHtml = orderedWorkflowKeys.map(key => {
    const wf = worklogData.workflows[key];
    const t = wf[lang];
    const nodesHtml = wf.steps.map(s => `
      <div class="workflow-node">
        <span class="workflow-node-code">${s.code}</span>
        <span class="workflow-node-name">${s.name}</span>
        <span class="workflow-node-desc">${s[lang]}</span>
      </div>
    `).join('\n');
    return `
      <div class="workflow-box">
        <div class="workflow-box-title">${t.title}</div>
        <div class="workflow-box-sub">${t.subtitle}</div>
        <div class="workflow-nodes">${nodesHtml}</div>
      </div>
    `;
  }).join('\n');

  const capRowsHtml = worklogData.capabilityMatrix
    .filter(c => !c.tracks || c.tracks.includes(track.id))
    .map(c => {
      const t = c[lang];
      return `
        <tr>
          <td>${t.area}</td>
          <td>${t.practice}</td>
          <td>${t.output}</td>
        </tr>
      `;
    }).join('\n');

  const trackLogs = worklogData.logs.filter(l => !l.tracks || l.tracks.includes(track.id));
  const workTags = Array.from(new Set(trackLogs.map(l => l.tag))).filter(Boolean);
  const workTagBtnsHtml = [
    `<button class="tag-filter-btn active" data-tag="all">${locale.filterAll}</button>`,
    ...workTags.map(tag => `<button class="tag-filter-btn" data-tag="${tag}">${tag}</button>`)
  ].join('\n');

  const logCardsHtml = trackLogs
    .map(l => {
      const t = l[lang];
      return `
        <article class="worklog-card" data-tag="${l.tag}">
          <div class="worklog-card-meta">
            <span class="worklog-tag">${l.tag}</span>
            <time class="worklog-date">${l.date}</time>
          </div>
          <h3 class="worklog-card-title">${t.title}</h3>
          <div class="worklog-grid">
            <div class="worklog-row"><strong>${lang === 'ko' ? '상황' : 'Context'}</strong>${t.context}</div>
            <div class="worklog-row"><strong>${lang === 'ko' ? '실행' : 'Action'}</strong>${t.action}</div>
            <div class="worklog-row"><strong>${lang === 'ko' ? '회고' : 'Reflection'}</strong>${t.reflection}</div>
          </div>
        </article>
      `;
    }).join('\n');

  const workContent = `
  <div class="py-8">
    <a href="../index.html" class="blog-back-link">
      ${locale.backToHome}
    </a>
    <header style="margin-bottom: 1.75rem;">
      <h1 style="font-family: var(--font-sans); font-size: 2.2rem; font-weight: 600; margin-bottom: 0.4rem;">${locale.workTitle}</h1>
      <p style="font-size: 1.05rem; color: var(--text-secondary);">${worklogData.meta.company} · ${worklogData.meta.team[lang]} (Updated ${worklogData.meta.lastUpdated})</p>
    </header>

    <div class="nda-banner">${worklogData.meta.ndaNotice[lang]}</div>

    <section class="work-section">
      <div class="work-section-header">
        <h2 class="work-section-title">${lang === 'ko' ? '1. 역할 확장 흐름 (Role Progression)' : '1. Role Progression'}</h2>
        <p class="work-section-subtitle">${lang === 'ko' ? '단위 공정 엔지니어에서 고객 대응 Customer DRI로 확장된 실무 타임라인' : 'Progression from unit-process engineering to Customer DRI ownership'}</p>
      </div>
      <div class="role-flow-grid">
        ${roleCardsHtml}
      </div>
    </section>

    <section class="work-section">
      <div class="work-section-header">
        <h2 class="work-section-title">${lang === 'ko' ? '2. 핵심 업무 흐름도 (Field Workflows)' : '2. Core Field Workflows'}</h2>
        <p class="work-section-subtitle">${lang === 'ko' ? '현장에서 매일 다루는 공정 시퀀스와 고객 이슈 해결 프로세스' : 'Daily process sequence and customer issue resolution loop'}</p>
      </div>
      ${workflowsHtml}
    </section>

    <section class="work-section">
      <div class="work-section-header">
        <h2 class="work-section-title">${lang === 'ko' ? '3. 실무 역량 매트릭스 (Capability Matrix)' : '3. Capability & Evidence Matrix'}</h2>
        <p class="work-section-subtitle">${lang === 'ko' ? '현장 실행 방식과 검증된 산출물 기준 정리' : 'Structured mapping of field practices and verified outcomes'}</p>
      </div>
      <div class="work-table-wrap">
        <table class="work-table">
          <thead>
            <tr>
              <th>${lang === 'ko' ? '핵심 역량' : 'Capability'}</th>
              <th>${lang === 'ko' ? '현장 실행 방식' : 'Field Execution'}</th>
              <th>${lang === 'ko' ? '검증된 결과' : 'Outcome'}</th>
            </tr>
          </thead>
          <tbody>
            ${capRowsHtml}
          </tbody>
        </table>
      </div>
    </section>

    <section class="work-section">
      <div class="work-section-header">
        <h2 class="work-section-title">${lang === 'ko' ? '4. 현장 기록 및 회고 (Field Notes)' : '4. Field Notes & Reflections'}</h2>
        <p class="work-section-subtitle">${lang === 'ko' ? 'data/worklog.json에 지속적으로 누적되는 NDA 비식별화 실무 로그' : 'Ongoing NDA-safe field logs continuously maintained in data/worklog.json'}</p>
      </div>
      <div class="worklog-tags-container" style="display: flex; gap: 0.5rem; margin-bottom: 1.1rem; flex-wrap: wrap;">
        ${workTagBtnsHtml}
      </div>
      <div class="worklog-list">
        ${logCardsHtml}
      </div>
    </section>
  </div>
  `;

  fs.writeFileSync(path.join(dirWork, 'index.html'), compilePage(workContent, `${locale.workTitle} ${locale.titleSuffix}`, locale.workDesc, 'work', lang, 2 + depthOffset, null, null, trackPrefix, false, 'work/index.html'));
  console.log(`Generated /${trackPrefix}${lang}/work/index.html`);


  // 3. Blog List & Individual Blog Articles
  if (track.id === 'semi') {
    globalAllBlogPosts = trackPosts;
  }

  // Extract unique categories dynamically
  const categories = Array.from(new Set(trackPosts.map(p => p.category))).filter(Boolean);
  categories.sort();

  const categoryButtons = [
    `<button class="tag-filter-btn active" data-category="all">${locale.filterAll}</button>`,
    ...categories.map(cat => `<button class="tag-filter-btn" data-category="${cat}">${cat}</button>`)
  ].join('\n');

  // Generate individual blog post pages for this language
  trackPosts.forEach(post => {
    const postDir = path.join(dirBlog, post.slug);
    if (!fs.existsSync(postDir)) {
      fs.mkdirSync(postDir, { recursive: true });
    }

    const langData = post[lang];
    const cleanBody = langData.content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    const mdContent = `# ${langData.title}\n\n${langData.description}\n\n${cleanBody}`;
    const mdJson = JSON.stringify(mdContent);

    // Reading time calculation
    const readingTime = calculateReadingTime(langData.content, lang);
    const readingTimeLabel = lang === 'ko' ? `${readingTime}분 분량` : `${readingTime} min read`;

    // TOC and ID-processed content
    const { content: processedContent, tocHtml } = generateTocAndProcessContent(langData.content, lang);

    // Cross-language details mapping
    const targetOppositeLang = (lang === 'ko') ? 'en' : 'ko';
    const hasOppositePost = post[targetOppositeLang] ? true : false;
    const detailRelRoot = '../'.repeat(3 + depthOffset);
    const oppositeLangSwitchHref = hasOppositePost 
      ? `${detailRelRoot}${trackPrefix}${targetOppositeLang}/blog/${post.slug}/index.html` 
      : `${detailRelRoot}${trackPrefix}${targetOppositeLang}/blog/index.html`;

    const postContent = `
      <article class="prose-article">
        <a href="../index.html" class="blog-back-link">
          ${locale.backToBlog}
        </a>
        <header class="article-header">
          <h1 class="article-main-title">${langData.title}</h1>
          <div class="article-meta-row" style="margin-top: 1rem;">
            <div class="article-meta-info">
              <span class="article-category-badge">${post.category}</span>
              <span class="divider-pipe">•</span>
              <time class="tabular-nums" datetime="${post.date}">${post.date}</time>
              <span class="divider-pipe">•</span>
              <span class="tabular-nums">${readingTimeLabel}</span>
            </div>
            
            <div class="ai-dropdown-container">
              <button class="icon-btn ai-dropdown-trigger" onclick="toggleAiDropdown(event)" data-tooltip="${locale.shareTooltip}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                <span>${locale.shareAndCopy}</span>
              </button>
              <div class="ai-dropdown-menu">
                <button class="ai-dropdown-item" onclick="copyPostMarkdown(event, '${post.slug}')">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  <span>${locale.copyForLlm}</span>
                </button>
                <a class="ai-dropdown-item" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://junseo.site/' + trackPrefix + lang + '/blog/' + post.slug + '/')}" target="_blank">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  <span>${locale.shareOnLinkedin}</span>
                </a>
                <a class="ai-dropdown-item" href="mailto:?subject=${encodeURIComponent(langData.title)}&body=${encodeURIComponent((lang === 'ko' ? '오준서 님의 블로그 글을 공유합니다: ' : 'Sharing an article by Junseo Oh: ') + 'https://junseo.site/' + trackPrefix + lang + '/blog/' + post.slug + '/')}" style="text-decoration: none;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>${locale.sendViaEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </header>
        <div class="article-layout-container">
          <div class="article-body-wrapper">
            <div class="article-body-content">
              ${processedContent}
            </div>
          </div>
          ${tocHtml}
        </div>
        
        <!-- Recommended Posts Section -->
        <hr style="margin: 4rem 0 2rem 0; border: 0; border-top: 1px solid var(--border-color);">
        <section class="recommended-section">
          <h3 class="recommended-title">${lang === 'ko' ? '다른 글 읽어보기' : 'Read More Articles'}</h3>
          <div class="recommended-grid" id="recommended-posts-grid"></div>
          
          <details class="similarity-info-details">
            <summary class="similarity-info-summary">
              <svg class="info-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="position: relative; top: 1.5px; margin-right: 4px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              <span>${lang === 'ko' ? '연관도 계산 방식 알아보기' : 'How similarity is calculated'}</span>
            </summary>
            <div class="similarity-info-content">
              <p>${lang === 'ko' ? '본 포트폴리오의 추천 콘텐츠는 <strong>Google Gemini API(gemini-embedding-2 모델)</strong>를 활용해 추출한 <strong>다차원 텍스트 임베딩 벡터 간의 코사인 유사도(Cosine Similarity)</strong>를 기준으로 정렬됩니다.' : 'Recommended content on this portfolio is sorted based on the <strong>Cosine Similarity</strong> between <strong>multi-dimensional text embedding vectors</strong> extracted using the <strong>Google Gemini API (gemini-embedding-2 model)</strong>.'}</p>
              <p>${lang === 'ko' ? '글의 제목, 카테고리, 요약 설명 및 전체 본문을 종합 분석하여 단순한 키워드 일치를 넘어선 의미론적 연관성(Semantic Similarity)을 판별합니다. API 호출이 불가한 환경에서는 <strong>로컬 TF-IDF 기반의 단어 빈도 분석 알고리즘</strong>으로 자동 전환(Fallback)되어 연관도를 계산합니다.' : 'By analyzing the title, category, description, and full body text, it evaluates semantic relevance beyond simple keyword matching. If the API is unavailable, it automatically falls back to a <strong>local TF-IDF term frequency analysis algorithm</strong>.'}</p>
            </div>
          </details>
        </section>

        <!-- Embedded markdown database for LLM text copying -->
        <script type="application/json" id="markdown-${post.slug}">
          ${mdJson}
        </script>

        <script>
          document.addEventListener('DOMContentLoaded', () => {
            const recommended = ${JSON.stringify((recommendationsMap[`${lang}_blog_${post.slug}`] || []).filter(r => trackPostSlugSet.has(r.slug)).slice(0, 3))};
            const recommendedGrid = document.getElementById('recommended-posts-grid');
            
            if (recommendedGrid) {
              recommendedGrid.innerHTML = recommended.map(p => \`
                <a href="../\${p.slug}/index.html" class="recommended-card">
                  <div class="recommended-card-meta">
                    <div style="display: flex; align-items: center; gap: 0.4rem;">
                      <span class="recommended-card-category">\${p.category}</span>
                      <div class="similarity-donut-wrapper">
                        <svg class="similarity-donut" width="12" height="12" viewBox="0 0 20 20" style="vertical-align: middle; opacity: 0.85;">
                          <circle cx="10" cy="10" r="8" fill="transparent" stroke="var(--border-color, #e5e7eb)" stroke-width="3"></circle>
                          <circle cx="10" cy="10" r="8" fill="transparent" stroke="var(--accent-color)" stroke-width="3" 
                                  stroke-dasharray="50.24" stroke-dashoffset="\${50.24 - (50.24 * p.score) / 100}" stroke-linecap="round" transform="rotate(-90 10 10)"></circle>
                        </svg>
                        <span class="similarity-tooltip">${lang === 'ko' ? '해당 글과의 연관성' : 'Similarity'}: \${p.score}%</span>
                      </div>
                    </div>
                    <span class="recommended-card-date">\${p.date}</span>
                  </div>
                  <h4 class="recommended-card-title">\${p.title}</h4>
                  <p class="recommended-card-desc">\${p.description}</p>
                </a>
              \`).join('');
            }
          });
        </script>
      </article>
    `;

    const postImgMatch = langData.content && langData.content.match(/<img[^>]+src=["']([^"']+)["']/i);
    const postOgImage = post.image || (postImgMatch ? postImgMatch[1] : null);

    fs.writeFileSync(path.join(postDir, 'index.html'), compilePage(postContent, `${langData.title} ${locale.titleSuffix}`, langData.description, 'blog', lang, 3 + depthOffset, oppositeLangSwitchHref, postOgImage, trackPrefix, true, `blog/${post.slug}/index.html`));
  });

  // Generate /lang/blog/index.html (Blog listing page)
  let blogListings = trackPosts.map(post => {
    const trans = post[lang];
    const cleanContent = trans.content.replace(/<[^>]*>/g, ' ').replace(/"/g, '&quot;').toLowerCase();
    const readingTime = calculateReadingTime(trans.content, lang);
    const readingTimeLabel = lang === 'ko' ? `${readingTime}분` : `${readingTime} min`;
    return `
    <div class="blog-table-row blog-hover-item" data-category="${post.category}" data-date="${post.date}" data-title="${trans.title.toLowerCase()}" data-description="${trans.description.replace(/"/g, '&quot;')}" data-search-content="${cleanContent}">
      <div class="col-title">
        <a href="./${post.slug}/index.html" class="item-title-link">${trans.title}</a>
      </div>
      <div class="col-category">
        <span class="status-badge badge-${post.category.toLowerCase()}">${post.category}</span>
      </div>
      <div class="col-date tabular-nums">${post.date}</div>
      <div class="col-reading-time tabular-nums">${readingTimeLabel}</div>
    </div>
    `;
  }).join('\n');

  const blogIndexContent = `
  <div class="py-8">
    <a href="../index.html" class="blog-back-link">
      ${locale.backToHome}
    </a>
    <header class="mb-10" style="margin-bottom: 2.5rem;">
      <h1 style="font-family: var(--font-sans); font-size: 2.2rem; font-weight: 600; margin-bottom: 0.5rem;">Blog</h1>
      <p style="font-size: 1.1rem; color: var(--text-secondary);">${locale.blogGreeting}</p>
    </header>
    
    <input type="text" id="blog-search" class="search-input-box" placeholder="${locale.searchPlaceholder}" style="margin-bottom: 1.25rem;">
    
    <div class="blog-controls-row">
      <div class="blog-tags-container">
        ${categoryButtons}
      </div>
      <div class="blog-sort-container">
        <select id="blog-sort" class="sort-select-box" aria-label="Sort blog posts">
          <option value="latest">${lang === 'ko' ? '최신순' : 'Latest'}</option>
          <option value="oldest">${lang === 'ko' ? '오래된순' : 'Oldest'}</option>
          <option value="alphabetical">${lang === 'ko' ? '제목순' : 'Alphabetical'}</option>
        </select>
      </div>
    </div>
    
    <div class="blog-table-container">
      <div class="blog-table-header">
        <div class="col-title">TITLE</div>
        <div class="col-category">CATEGORY</div>
        <div class="col-date">DATE</div>
        <div class="col-reading-time">READ TIME</div>
      </div>
      <div class="blog-table-body" id="blog-posts-list">
        ${blogListings}
      </div>
    </div>
    <div id="blog-pagination-wrapper" class="blog-pagination-wrapper"></div>
  </div>
  `;

  fs.writeFileSync(path.join(dirBlog, 'index.html'), compilePage(blogIndexContent, locale.blogTitle, locale.blogDesc, 'blog', lang, 2 + depthOffset, null, null, trackPrefix, false, 'blog/index.html'));
  console.log(`Generated /${trackPrefix}${lang}/blog/index.html (${trackPosts.length} posts)`);


  // Helper function to format compact period dates per language
  function formatCompactPeriod(periodStr, lang) {
    if (!periodStr) return '';
    const presentLabel = lang === 'ko' ? '현재' : 'Present';
    let formatted = periodStr.replace(/현재/g, presentLabel);
    
    // Replace 2024. 09. 01. ~ 2024. 12. 31. -> 24.09 ~ 24.12
    // If same year/month or compact format:
    // Regex matches 20XX. MM. DD. -> XX.MM
    formatted = formatted.replace(/20(\d{2})\.\s*(\d{2})\.\s*\d{2}\./g, '$1.$2');
    formatted = formatted.replace(/\s*~\s*/g, ' – ');
    return formatted;
  }

  // 4. Projects Page (/lang/projects/index.html)
  const listRelRoot = '../'.repeat(2 + depthOffset);
  let designGridContent = trackProjects.map(p => {
    const trans = p[lang];
    const imgPath = p.image.startsWith('/') ? listRelRoot + p.image.substring(1) : p.image;
    const tagHTML = p.tags ? p.tags.map(t => `<span class="design-card-tag">${t.trim()}</span>`).join('') : '';
    const formattedPeriod = formatCompactPeriod(p.period, lang);
    return `
    <a class="design-card-item" href="./${p.slug}/index.html" data-type="${p.type}" data-date="${p.date}" data-title="${trans.title.toLowerCase()}" data-image="${imgPath}" data-description="${trans.description}" data-tags="${p.tags.join(',')}" style="text-decoration: none; color: inherit;">
      <span class="recommended-card-category">${trans.category}</span>
      <h3 class="design-card-title">${trans.title}</h3>
      <div class="design-card-sub-info">
        <span class="design-card-date">${formattedPeriod}</span>
      </div>
    </a>
    `;
  }).join('\n');

  const designIndexContent = `
  <div class="py-8">
    <a href="../index.html" class="blog-back-link">
      ${locale.backToHome}
    </a>
    <header style="margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
      <div>
        <h1 style="font-family: var(--font-sans); font-size: 2.2rem; font-weight: 600; margin-bottom: 0.5rem;">Projects</h1>
        <p style="font-size: 1.1rem; color: var(--text-secondary);">${locale.projectsDesc}</p>
      </div>
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <div class="projects-sort-container">
          <select id="projects-sort" class="sort-select-box" aria-label="Sort projects">
            <option value="featured">${lang === 'ko' ? '추천순' : 'Featured'}</option>
            <option value="latest">${lang === 'ko' ? '최신순' : 'Latest'}</option>
            <option value="oldest">${lang === 'ko' ? '오래된순' : 'Oldest'}</option>
            <option value="alphabetical">${lang === 'ko' ? '제목순' : 'Alphabetical'}</option>
          </select>
        </div>
        <div class="view-toggle-buttons" style="display: flex; gap: 0.25rem; background-color: var(--bg-secondary); border: 1px solid var(--border-color); padding: 0.25rem; border-radius: 2rem; align-items: center;">
          <button id="toggle-grid-btn" class="toggle-view-btn" aria-label="Grid View" style="outline: none;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          </button>
          <button id="toggle-list-btn" class="toggle-view-btn active" aria-label="List View" style="outline: none;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          </button>
        </div>
      </div>
    </header>

    <div class="projects-tags-container" style="display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap;">
      <button class="tag-filter-btn active" data-filter="all">${locale.filterAll}</button>
      ${track.id === 'biz'
        ? `<button class="tag-filter-btn" data-filter="business">${locale.filterBusiness}</button>
      <button class="tag-filter-btn" data-filter="field">${locale.filterField}</button>
      <button class="tag-filter-btn" data-filter="software">${locale.filterSoftwareAi}</button>`
        : `<button class="tag-filter-btn" data-filter="hardware">${locale.filterHardware}</button>
      <button class="tag-filter-btn" data-filter="software">${locale.filterSoftware}</button>`}
    </div>
    
    <div class="design-grid-container" id="projects-grid">
      ${designGridContent}
    </div>
  </div>
  `;

  fs.writeFileSync(path.join(dirProjects, 'index.html'), compilePage(designIndexContent, locale.projectsTitle, locale.projectsDesc, 'projects', lang, 2 + depthOffset, null, null, trackPrefix, false, 'projects/index.html'));
  console.log(`Generated /${trackPrefix}${lang}/projects/index.html (${trackProjects.length} projects)`);

  // Generate individual project detail pages
  trackProjects.forEach(proj => {
    const projDir = path.join(dirProjects, proj.slug);
    if (!fs.existsSync(projDir)) {
      fs.mkdirSync(projDir, { recursive: true });
    }

    const proseGroup = projectProseData[lang];
    const projDetail = proseGroup[proj.id];

    if (!projDetail) {
      console.warn(`Project prose details not found for ID: ${proj.id}`);
      return;
    }

    const cleanBody = projDetail.prose.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    const mdContent = `# ${projDetail.title}\n\n${projDetail.meta}\n\n${cleanBody}`;
    const mdJson = JSON.stringify(mdContent);

    // Reading time calculation
    const readingTime = calculateReadingTime(projDetail.prose, lang);
    const readingTimeLabel = lang === 'ko' ? `${readingTime}분 분량` : `${readingTime} min read`;

    // TOC and ID-processed content
    const { content: processedContent, tocHtml } = generateTocAndProcessContent(projDetail.prose, lang);

    // Cross-language details mapping
    const targetOppositeLang = (lang === 'ko') ? 'en' : 'ko';
    const projDetailRelRoot = '../'.repeat(3 + depthOffset);
    const oppositeLangSwitchHref = `${projDetailRelRoot}${trackPrefix}${targetOppositeLang}/projects/${proj.slug}/index.html`;

    const projectContent = `
      <article class="prose-article">
        <a href="../index.html" class="blog-back-link">
          ${lang === 'ko' ? '← 프로젝트 목록으로' : '← Back to Projects list'}
        </a>
        <header class="article-header">
          <h1 class="article-main-title">${projDetail.title}</h1>
          <div class="article-meta-row" style="margin-top: 1rem;">
            <div class="article-meta-info">
              <span class="article-category-badge">${projDetail.meta}</span>
              <span class="divider-pipe">•</span>
              <time class="tabular-nums">${projDetail.date || ''}</time>
              <span class="divider-pipe">•</span>
              <span class="tabular-nums">${readingTimeLabel}</span>
            </div>
            
            <div class="ai-dropdown-container">
              <button class="icon-btn ai-dropdown-trigger" onclick="toggleAiDropdown(event)" data-tooltip="${locale.shareTooltip}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                <span>${locale.shareAndCopy}</span>
              </button>
              <div class="ai-dropdown-menu">
                <button class="ai-dropdown-item" onclick="copyPostMarkdown(event, '${proj.slug}')">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  <span>${locale.copyForLlm}</span>
                </button>
                <a class="ai-dropdown-item" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://junseo.site/' + trackPrefix + lang + '/projects/' + proj.slug + '/')}" target="_blank">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  <span>${locale.shareOnLinkedin}</span>
                </a>
                <a class="ai-dropdown-item" href="mailto:?subject=${encodeURIComponent(projDetail.title)}&body=${encodeURIComponent((lang === 'ko' ? '오준서 님의 프로젝트 레포트를 공유합니다: ' : 'Sharing a project report by Junseo Oh: ') + 'https://junseo.site/' + trackPrefix + lang + '/projects/' + proj.slug + '/')}" style="text-decoration: none;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>${locale.sendViaEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </header>
        <div class="article-layout-container">
          <div class="article-body-wrapper">
            <div class="article-body-content">
              ${processedContent}
            </div>
          </div>
          ${tocHtml}
        </div>

        <!-- Recommended Projects Section -->
        <hr style="margin: 4rem 0 2rem 0; border: 0; border-top: 1px solid var(--border-color);">
        <section class="recommended-section">
          <h3 class="recommended-title">${lang === 'ko' ? '다른 프로젝트 둘러보기' : 'Read More Projects'}</h3>
          <div class="recommended-grid" id="recommended-projects-grid"></div>
          
          <details class="similarity-info-details">
            <summary class="similarity-info-summary">
              <svg class="info-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="position: relative; top: 1.5px; margin-right: 4px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              <span>${lang === 'ko' ? '연관도 계산 방식 알아보기' : 'How similarity is calculated'}</span>
            </summary>
            <div class="similarity-info-content">
              <p>${lang === 'ko' ? '본 포트폴리오의 추천 콘텐츠는 <strong>Google Gemini API(gemini-embedding-2 모델)</strong>를 활용해 추출한 <strong>다차원 텍스트 임베딩 벡터 간의 코사인 유사도(Cosine Similarity)</strong>를 기준으로 정렬됩니다.' : 'Recommended content on this portfolio is sorted based on the <strong>Cosine Similarity</strong> between <strong>multi-dimensional text embedding vectors</strong> extracted using the <strong>Google Gemini API (gemini-embedding-2 model)</strong>.'}</p>
              <p>${lang === 'ko' ? '글의 제목, 카테고리, 요약 설명 및 전체 본문을 종합 분석하여 단순한 키워드 일치를 넘어선 의미론적 연관성(Semantic Similarity)을 판별합니다. API 호출이 불가한 환경에서는 <strong>로컬 TF-IDF 기반의 단어 빈도 분석 알고리즘</strong>으로 자동 전환(Fallback)되어 연관도를 계산합니다.' : 'By analyzing the title, category, description, and full body text, it evaluates semantic relevance beyond simple keyword matching. If the API is unavailable, it automatically falls back to a <strong>local TF-IDF term frequency analysis algorithm</strong>.'}</p>
            </div>
          </details>
        </section>

        <!-- Embedded markdown database for LLM text copying -->
        <script type="application/json" id="markdown-${proj.slug}">
          ${mdJson}
        </script>

        <script>
          document.addEventListener('DOMContentLoaded', () => {
            const recommended = ${JSON.stringify((recommendationsMap[`${lang}_project_${proj.slug}`] || []).filter(r => trackProjectSlugSet.has(r.slug)).slice(0, 3))};
            const recommendedGrid = document.getElementById('recommended-projects-grid');
            
            if (recommendedGrid) {
              recommendedGrid.innerHTML = recommended.map(p => \`
                <a href="../\${p.slug}/index.html" class="recommended-card">
                  <div class="recommended-card-meta">
                    <div style="display: flex; align-items: center; gap: 0.4rem;">
                      <span class="recommended-card-category">\${p.category}</span>
                      <div class="similarity-donut-wrapper">
                        <svg class="similarity-donut" width="12" height="12" viewBox="0 0 20 20" style="vertical-align: middle; opacity: 0.85;">
                          <circle cx="10" cy="10" r="8" fill="transparent" stroke="var(--border-color, #e5e7eb)" stroke-width="3"></circle>
                          <circle cx="10" cy="10" r="8" fill="transparent" stroke="var(--accent-color)" stroke-width="3" 
                                  stroke-dasharray="50.24" stroke-dashoffset="\${50.24 - (50.24 * p.score) / 100}" stroke-linecap="round" transform="rotate(-90 10 10)"></circle>
                        </svg>
                        <span class="similarity-tooltip">${lang === 'ko' ? '해당 글과의 연관성' : 'Similarity'}: \${p.score}%</span>
                      </div>
                    </div>
                  </div>
                  <h4 class="recommended-card-title">\${p.title}</h4>
                  <p class="recommended-card-desc">\${p.description}</p>
                </a>
              \`).join('');
            }
          });
        </script>
      </article>
    `;

    const projOgImage = proj.image || null;
    fs.writeFileSync(path.join(projDir, 'index.html'), compilePage(projectContent, `${projDetail.title} ${locale.titleSuffix}`, proj[lang].description, 'projects', lang, 3 + depthOffset, oppositeLangSwitchHref, projOgImage, trackPrefix, true, `projects/${proj.slug}/index.html`));
  });
});
}); // end trackConfigs.forEach

// Sitemap Generator
function generateSitemap(allPosts) {
  const baseUrl = 'https://junseo.site';
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  const staticPaths = [
    '',
    '/ko/index.html',
    '/ko/work/index.html',
    '/ko/blog/index.html',
    '/ko/projects/index.html',
    '/en/index.html',
    '/en/work/index.html',
    '/en/blog/index.html',
    '/en/projects/index.html'
  ];

  staticPaths.forEach(p => {
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}${p}</loc>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += `  </url>\n`;
  });

  allPosts.forEach(post => {
    ['ko', 'en'].forEach(lang => {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/${lang}/blog/${post.slug}/index.html</loc>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.6</priority>\n`;
      xml += `  </url>\n`;
    });
  });

  projectsMeta.filter(p => !p.tracks || p.tracks.includes('semi')).forEach(proj => {
    ['ko', 'en'].forEach(lang => {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/${lang}/projects/${proj.slug}/index.html</loc>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.6</priority>\n`;
      xml += `  </url>\n`;
    });
  });

  xml += `</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
  console.log('Generated /sitemap.xml');
}

// RSS Feed Generator
function generateRss(allPosts) {
  const baseUrl = 'https://junseo.site';
  
  ['ko', 'en'].forEach(lang => {
    const isKo = lang === 'ko';
    let xml = `<?xml version="1.0" encoding="UTF-8" ?>\n`;
    xml += `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n`;
    xml += `<channel>\n`;
    xml += `  <title>${isKo ? '오준서 기술 블로그' : 'Junseo Oh Tech Blog'}</title>\n`;
    xml += `  <link>${baseUrl}/${lang}/blog/index.html</link>\n`;
    xml += `  <description>${isKo ? '반도체 패키징 및 테스트 엔지니어 오준서의 기술 블로그' : 'Technical insights of Junseo Oh, Semiconductor Packaging & Test Engineer'}</description>\n`;
    xml += `  <language>${isKo ? 'ko-KR' : 'en-US'}</language>\n`;
    xml += `  <atom:link href="${baseUrl}/${lang}/blog/feed.xml" rel="self" type="application/rss+xml" />\n`;

    const sortedPosts = [...allPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedPosts.slice(0, 20).forEach(post => {
      const trans = post[lang];
      xml += `  <item>\n`;
      xml += `    <title><![CDATA[${trans.title}]]></title>\n`;
      xml += `    <link>${baseUrl}/${lang}/blog/${post.slug}/index.html</link>\n`;
      xml += `    <guid>${baseUrl}/${lang}/blog/${post.slug}/index.html</guid>\n`;
      xml += `    <pubDate>${new Date(post.date).toUTCString()}</pubDate>\n`;
      xml += `    <description><![CDATA[${trans.description}]]></description>\n`;
      xml += `  </item>\n`;
    });

    xml += `</channel>\n`;
    xml += `</rss>\n`;
    
    const feedDir = path.join(ROOT, lang, 'blog');
    if (!fs.existsSync(feedDir)) {
      fs.mkdirSync(feedDir, { recursive: true });
    }
    fs.writeFileSync(path.join(feedDir, 'feed.xml'), xml);
    console.log(`Generated /${lang}/blog/feed.xml`);
  });
}

// Generate sitemap and RSS feeds
  generateSitemap(globalAllBlogPosts);
  generateRss(globalAllBlogPosts);

  console.log('Static site compilation complete!');
}

buildAll().catch(console.error);
