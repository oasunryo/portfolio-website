# Junseo Oh — Dual-Track Personal Portfolio

> 반도체 공정·고객 대응 엔지니어 및 빌더 오준서의 듀얼 트랙 개인 포트폴리오 웹사이트

- **Semiconductor Track (Root):** [junseo.site](https://www.junseo.site) (`/ko/`, `/en/`)
- **Startup / Customer-Facing Track:** [junseo.site/biz/](https://www.junseo.site/biz/) (`/biz/ko/`, `/biz/en/`)

---

## Overview

광운대학교 전기공학과(2027년 2월 졸업 예정) 및 **앰코테크놀로지 코리아(Amkor Technology Korea)**에서 DP 공정 엔지니어를 거쳐 **Customer Engineer(Customer DRI)**로 근무 중인 오준서의 정적 포트폴리오 시스템입니다.

단일 코드베이스(`scripts/build.js`)와 구조화 JSON DB(`data/`)에서 두 개의 독립된 트랙을 동시 컴파일합니다.
- **루트(`junseo.site`)**: 반도체 대기업(공정기술·양산·수율) 타겟 — 11개 핵심 엔지니어링 프로젝트, 163개 기술 포스트.
- **서브 경로(`junseo.site/biz/`)**: 스타트업 고객 접점(BD·Technical Sales·Field Engineering·PM·Community) 타겟 — 7개 비실험 실전 프로젝트(`@kkomsubuilder`, `2001Runners`, `후암동`, `계단뿌셔클럽 박람회 부스`, `현장 급전 매뉴얼 표준화`, `Context Relay`, `Multi-Agent Sheets`), 79개 포스트.

## Features

- **Dual-Track Static Compilation** — 단일 빌드(`node scripts/build.js`)로 반도체 루트(`/ko/`, `/en/`)와 비즈니스 서브 경로(`/biz/ko/`, `/biz/en/`)를 동시 생성하며, 헤더 간 상호 노출을 차단해 각 URL이 독립 포트폴리오로 동작.
- **한국어 / English 이중 언어 지원** 및 **다크 / 라이트 모드 토글** (`localStorage` 유지).
- **Gemini Embeddings Similarity Recommendation System** — `src/embeddingHelper.js`에서 `gemini-embedding-2` 벡터 코사인 유사도를 사전 계산해 트랙 내 상위 3개 연관 콘텐츠를 자동 추천 (`data/.embedding_cache.json` 증분 캐싱 + 로컬 TF-IDF 자동 Fallback).
- **Dynamic OG / Twitter Card** — 프로젝트별 고유 썸네일(`assets/projects/*.png`)을 `og:image`로 자동 주입.
- **Zero-Dependency Architecture** — 순수 HTML5 + Vanilla CSS(`index.css`) + Pure ES6+ JS(`main.js`) + MathJax 3.

## Projects (17 Total in DB)

| # | 프로젝트 | 분야 | 트랙 |
| :-: | :--- | :--- | :--- |
| 01 | Ceramic Capillary Geometry | 반도체 후공정 | `semi` |
| 02 | Packaging & Test Fundamentals | 패키징 테스트 | `semi` |
| 03 | FPGA & Verilog HDL Systems | 디지털 회로 설계 | `semi` |
| 04 | TinNO₃ EUV Photoresist | 반도체 전공정 | `semi` |
| 05 | Spotfire Process Analytics | 수율 데이터 분석 | `semi` |
| 06 | MCU AC Power Meter | 임베디드 회로 | `semi` |
| 07 | 3-Band Audio Level Meter | 아날로그 회로 | `semi` |
| 08 | CC-CV Li-Ion Charger | 전력 전자 | `semi` |
| 09 | Dynamic Battery SOC Tester | 임베디드 펌웨어 | `semi` |
| 10 | ITO-based OLED Fabrication | 반도체 소자 | `semi` |
| 11 | Context Relay System | AI 워크플로우 | `semi`, `biz` |
| 12 | Kkomsubuilder (`@kkomsubuilder`) | 크리에이터 & 데이터 | `biz` |
| 13 | 2001Runners Community & Partnerships | 커뮤니티 & 브랜드 BD | `biz` |
| 14 | 후암동 골목상권 활성화 프로젝트 | 로컬 마케팅 & 제휴 | `biz` |
| 15 | 계단뿌셔클럽 박람회 부스 & 현장 온보딩 | 현장 소통 & 온보딩 | `biz` |
| 16 | 현장 급전 트러블슈팅 & 표준 매뉴얼화 | 현장 문제해결 & 표준화 | `biz` |
| 17 | Multi-Agent Sheets 운영 & 브리핑 자동화 | 프로덕트 & AI 자동화 | `biz` |

## Project Structure

```text
portfolio_webstie_builer_v2/
├── index.html                # 루트 리다이렉트 (/ko/index.html)
├── index.css                 # 전역 디자인 시스템
├── main.js                   # 테마, 필터, 페이지네이션, 무중력 스크롤
├── scripts/
│   └── build.js              # 듀얼 트랙 정적 사이트 컴파일러
├── src/
│   ├── embeddingHelper.js    # Gemini Embedding + TF-IDF Fallback 엔진
│   └── templates/            # 공통 HTML 템플릿 (head, header, footer, noise)
├── data/
│   ├── .embedding_cache.json # 언어·슬러그별 임베딩 캐시
│   ├── blog/*.json           # 통합 블로그 원본 DB (165개)
│   ├── worklog.json          # NDA 비식별화 실무 기록 DB
│   └── projects/*.json       # 프로젝트 원본 DB (17개)
├── assets/projects/          # 프로젝트 썸네일 (OG 이미지 겸용)
├── ko/ , en/                 # 빌드 출력: Semiconductor Track (Root)
├── biz/                      # 빌드 출력: Startup / Customer-Facing Track
└── docs/                     # CONTEXT_SNAPSHOT, TROUBLESHOOTING, 아키텍처 문서
```

## Build & Deployment

GitHub `main` 브랜치에 push 하면 Vercel이 자동으로 프로덕션 배포합니다.

```bash
node scripts/build.js   # 또는 npm run compile
git add -A
git commit -m "your message"
git push origin main
```

## Contact

- **Email:** junseo.oh.kr@gmail.com
- **LinkedIn:** [linkedin.com/in/junseokorea](https://linkedin.com/in/junseokorea)
- **Website (Semiconductor):** [junseo.site](https://www.junseo.site)
- **Website (Business & Builder):** [junseo.site/biz/](https://www.junseo.site/biz/)

---

© 2026 오준서 (Junseo Oh). All rights reserved.
