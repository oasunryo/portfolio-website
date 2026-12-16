# Portfolio Website Builder V2 - AI Agent Coding Rules & Harness Guidelines

## ⚖️ Rule Prioritization
* If a conflict occurs, these workspace rules override global settings.

## 🦖 Caveman & Ponytail Engine Integration
* **Caveman Engine (How to Talk)**:
  - Keep all chat conversations and explanations in Korean.
  - Use extremely direct, brief, and terse language.
  - Eliminate all pleasantries, fluff, and conversational intros/outros.
  - Preserve exact pathnames, code block content, commands, and errors.
* **Ponytail Engine (What to Build)**:
  - Adhere strictly to YAGNI (You Ain't Gonna Need It). Write only requested code.
  - Prioritize standard libraries, native browser APIs, and existing project dependencies.

---

## 1. Core Constraints and Architecture Rules

### 1.1. Build-First Dual-Track Static Compilation System
- **No Direct Modification**: Do NOT modify HTML files directly under `ko/`, `en/`, `biz/ko/`, or `biz/en/`. These folders are compiler outputs overwritten on every build execution.
- **Dual-Track Architecture**:
  - **Root (`ko/`, `en/`) — Semiconductor Track (`semi`)**: Samsung Electronics / SK hynix Process & Yield Engineering portfolio (11 engineering projects, 163+ posts).
  - **Subpath (`biz/ko/`, `biz/en/`, `biz/index.html`) — Startup / Customer-Facing Track (`biz`)**: BD, Technical Sales, Field Engineering, Community, PM portfolio (7 curated projects, 101+ posts). No cross-track header links.
- **Modification Targets**:
  - Markup structure and static layouts: Modify component templates inside [src/templates/](file:///Users/oasunryo/Files/Antigravity/portfolio_webstie_builer_v2/src/templates/) (`head.html`, `header.html`, `footer.html`, `noise.html`).
  - Data and metadata: Edit individual JSON files inside [data/projects/](file:///Users/oasunryo/Files/Antigravity/portfolio_webstie_builer_v2/data/projects/) and [data/blog/](file:///Users/oasunryo/Files/Antigravity/portfolio_webstie_builer_v2/data/blog/), and track/project metadata inside [scripts/build.js](file:///Users/oasunryo/Files/Antigravity/portfolio_webstie_builer_v2/scripts/build.js).
- **Run Compilations**: After modifying code or data, run `node scripts/build.js` (or `npm run compile`) in the project root to refresh all HTML files. Do NOT add a `"build"` script to `package.json`, as Vercel deploys this repository directly as root static files without a `public/` output directory.

### 1.2. Strict Tech Stack Control
- **No Frameworks**: Do NOT introduce frontend frameworks (e.g., React, Next.js, Vue) or utility-first CSS libraries (e.g., Tailwind CSS).
- **Tech Standards**: Code must be written strictly using **HTML5 + Vanilla CSS + Pure ES6+ JavaScript**.
- **Style Centralization**: All style declarations must reside inside [index.css](file:///Users/oasunryo/Files/Antigravity/portfolio_webstie_builer_v2/index.css) to maintain clean class-based layouts. Minimize inlining CSS properties inside HTML tags.

### 1.3. Localization and Relative Path Resolution
- **Relative Path Swapping**: When compiling multilingual and dual-track pages, relative paths (`${relPath}`) computed based on the page depth (`depth`) are dynamically referenced. If absolute paths (e.g., `/index.css`, `/logo/favicon.svg`) are hardcoded in templates, add them to the string substitution logic (`compilePage`) in [scripts/build.js](file:///Users/oasunryo/Files/Antigravity/portfolio_webstie_builer_v2/scripts/build.js) to compile them to relative paths.

---

## 2. Troubleshooting and Browser Quirks

### 2.1. Safari iOS/macOS Layout Fixes
- **Safe Area Header Calculations**: When defining sticky navigation headers (`.sticky-nav`) and top padding (`.pt-24`), incorporate the CSS `env(safe-area-inset-top)` variable to prevent overlaps with mobile notch boundaries:
  ```css
  header.sticky-nav {
    padding-top: calc(1.25rem + env(safe-area-inset-top, 0px));
  }
  ```
- **Modal Overlay Seam Protection**: To prevent gaps when scrolling bounces in Safari, apply negative viewport margins (`top: -10vh; bottom: -10vh; left: -10vw; right: -10vw;`) to the modal overlay (`.side-peek-overlay`).
- **Resetting Scroll Caches**: To avoid bugs where the previous modal's scroll coordinates persist when opening another side peek detail panel, reset the target container scroll top explicitly:
  ```javascript
  body.scrollTop = 0;
  ```

### 2.2. Safari Favicon Cache Bugs
- **Enforce Cache Busting Parameters**: Safari caches broken favicon states indefinitely if loading fails once. Keep the cache-busting query string parameter (`?v=1.0.1`) appended to all link tags, and ensure the root `index.html` also contains the same declarations.

---

## 3. UI Component Conventions

### 3.1. Premium Tooltip System
- **Implementation**: Do NOT use dynamic JS scripts to build tooltips. For accessibility and performance, declare text targets in the `data-tooltip` attribute of HTML elements, and style them using the CSS attribute selector `[data-tooltip]`:
  ```html
  <a href="..." data-tooltip="Tooltip Text">Link</a>
  ```

### 3.2. Carousels and Scroll Sliders
- **Dynamic Step Calculations**: To prevent coordinate misalignment inside `.carousel-container` during screen resizing, compute movement intervals dynamically by evaluating both `offsetWidth` and card `gap` variables.

### 3.3. Blog and Project Content Markup Rules
- **Direct HTML Insertion**: Detailed body content (`content`, `prose`) for posts and projects is rendered as raw HTML in the browser without markdown processing.
- **No Markdown Bold Syntax**: Writing markdown bold tags like `**text**` in body data will display raw asterisks (`**`) in the viewport.
- **Standard Emphasizing**: Use the HTML standard `<strong>text</strong>` tag to preserve markup formatting.

### 3.4. Optical Icon Alignment
- **Vertical Offsets**: Small SVG icons (e.g. 12–14px) placed adjacent to text can appear visually elevated even with `align-items: center` declared on the container.
- **Solution**: Adjust visual alignment by assigning relative positioning offsets such as `position: relative; top: 1px;` (or between 0.5px to 1.5px) to the SVG elements.

### 3.5. Interactive Preview Card Positioning
- **Dynamic Coordinates Correction**: Tooltips or preview cards tracked by mouse movements are prone to layout lag, rendering their height (`offsetHeight`) as 0 or drawing them offscreen.
- **Solution**:
  1. Register a `ResizeObserver` to re-evaluate card coordinates whenever content changes or image assets load.
  2. If the boundary calculations show the card card bottom exceeds the viewport height, position the card above the cursor or clamp it (`window.innerHeight - previewHeight - 15`) to keep it visible.
  3. Hook into the initial mouse coordinates immediately on `mouseenter` to render the card smoothly on the first frame.

### 3.6. No Decorative Emojis or Icons
- **Strict Emoji Limitations**: Do NOT use decorative emojis (e.g. 📊, 🔬, 💡, 🚀) or miscellaneous icons in headings, subtitles, or layout boxes.
- **Design Philosophy**: Keep content layouts minimal and standard, relying strictly on clean typography to establish a professional tone of voice.

### 3.7. Redundancy Elimination in Lists
- **No Text Duplication**: When implementing hover previews for list-view pages (e.g., blog list), do not duplicate list item texts inside the hover preview card.
- **Implementation Standard**: The main list layouts should only display high-density structured metadata columns (Category, Date, etc.) alongside the title. Keep detailed summaries (`Description`) hidden in the main body, storing them inside a `data-description` attribute to be exposed only on hover card previews.
- **Layout Stabilization (Fixed Width Columns)**: To avoid text overlapping during viewport shrinking, specify grid dimensions as: `1fr [fixed-width category] [fixed-width date] [fixed-width read-time]` (e.g., `1fr 120px 100px 80px`).
- **Alignment Conventions**: Center-align category badges, dates, and read times on desktop (`text-align: center`), and restore them to left-aligned (`text-align: left`) on mobile layouts using media queries.
- **Category Badge Color Themes**: Use defined pastel background colors for category chips (Architecture: `#edede9`, Career: `#d6ccc2`, Hardware: `#f5ebe0`, Insight: `#e3d5ca`, Semiconductor: `#d5bdaf`), and enforce `#1a1a1a` text color to guarantee readability.

### 3.8. Grid/List View Toggle and Caching
- **View Caching**: Persist the user's grid/list toggle selections across page reloads using browser `localStorage` (key: `projects-view`).
- **Grid Mode and Line Clamping**: When grid mode is active, render items in a 2-column layout (`grid-template-columns: repeat(2, 1fr)`). To maintain uniform card heights, clamp description summaries to a maximum of 2 lines (`line-clamp: 2`).
- **Skip Floating Previews in Grid Mode**: Because grid cards display sufficient visual and text content, bypass floating hover cards in grid mode via early returns to reduce visual clutter.

---

## 4. Media Assets and Performance Optimization

### 4.1. GitHub + jsDelivr CDN Asset Hosting
- **Keep Repositories Light**: Do NOT commit heavy image or chart assets to the web builder code repository.
- **Standard Asset Repository**: Upload media assets to the public repository `oasunryo/portfolio-assets`.
- **CDN Integration**: Reference assets using absolute `jsDelivr` URLs inside blog post JSON files (`data/blog/new/*.json`):
  ```text
  https://cdn.jsdelivr.net/gh/oasunryo/portfolio-assets@main/[path/filename]
  ```

### 4.2. Directory & Naming Conventions for Assets
- **Asset Directories**: Isolate media assets inside designated folders matching their post or project slugs:
  - Blog: `blog/[yyyy-mm-dd-slug]/` (e.g., `blog/2026-05-08-amkor-osat-interview-prep/`)
  - Project: `projects/[project-slug]/` (e.g., `projects/capillary-bonding/`)
- **Naming Standards**: Prevent broken link errors by using only **lowercase kebab-case** names without spaces or Korean characters (e.g., `wafer-process-chart.webp`).

### 4.3. Format and Lossless Compression
- **Lazy Loading**: Enforce `loading="lazy"` on all `<img>` tags inside body sections, and declare aspect ratios (`width`, `height`) to prevent Cumulative Layout Shifts (CLS).
- **Format Choices**: Use **WebP** for bitmap images (photos, charts) and **SVG** for vector structures (diagrams, simple designs).
- **Automated Compression**: The GitHub Action workflow (`image-actions`) configured in the asset repository compresses images losslessly on push, ensuring file sizes remain optimized.

---

---

## 6. Current Projects Reference List

Here is the standardized list of projects implemented in the portfolio (`data/projects/*.json` + `scripts/build.js`):

1. **Wire Bonding Capillary Reliability**
   - **KO Meta**: 반도체 / 와이어 본딩 캐필러리 신뢰성
   - **EN Meta**: SEMICONDUCTOR / WIRE BONDING CAPILLARY RELIABILITY
   - **Title**: *Effect of Ceramic Capillary Geometry on 1st Bond Morphology and Strength in Wire Bonding*

2. **Packaging & Test Theory Integration**
   - **KO Meta**: 반도체 / 후공정 패키지 및 테스트 종합 이론
   - **EN Meta**: SEMICONDUCTOR / PACKAGING & TEST THEORY INTEGRATION
   - **Title**: *Semiconductor Packaging & Test Engineering Fundamentals*

3. **FPGA & Verilog HDL System**
   - **KO Meta**: 디지털 설계 / FPGA 및 Verilog HDL 시스템
   - **EN Meta**: DIGITAL DESIGN / FPGA & VERILOG HDL SYSTEM
   - **Title**: *FPGA & Verilog HDL Digital Logic Circuit Design & Verification*

4. **EUV Inorganic Photoresist**
   - **KO Meta**: 차세대 노광 / EUV 무기 포토레지스트 공정
   - **EN Meta**: NEXT-GEN LITHOGRAPHY / EUV INORGANIC PHOTORESIST
   - **Title**: *TinNO₃: Next-Gen EUV Photoresist Innovation by Integrating Photoactive Nitrate Anion*

5. **Spotfire-based Yield Analysis**
   - **KO Meta**: 빅데이터 분석 / Spotfire 기반 반도체 수율 분석
   - **EN Meta**: BIG DATA / SPOTFIRE-BASED SEMICONDUCTOR YIELD ANALYSIS
   - **Title**: *Spotfire-based Semiconductor Manufacturing Process Data Analytics for Yield & Defect Optimization*

6. **MCU-based AC Power Meter**
   - **KO Meta**: 임베디드 회로 / MCU 기반 AC 전력계 설계
   - **EN Meta**: EMBEDDED CIRCUIT / MCU-BASED AC POWER METER DESIGN
   - **Title**: *Development of a Microcontroller-based Digital Single-Phase AC Power Meter Board*

7. **Active Filter Audio Level Meter**
   - **KO Meta**: 아날로그 회로 / 능동 필터 오디오 레벨 미터
   - **EN Meta**: ANALOG CIRCUIT / ACTIVE FILTER AUDIO LEVEL METER
   - **Title**: *Design & Verification of a 3-Band Audio Level Meter with Sallen-Key Active Filters*

8. **Smart Li-Ion Charger Design**
   - **KO Meta**: 전력 제어 / 스마트 리튬이온 차저 설계
   - **EN Meta**: POWER CONTROL / SMART LI-ION CHARGER DESIGN
   - **Title**: *Design & Verification of a Smart CC-CV Li-Ion Battery Charger with Precision Telemetry*

9. **Battery Capacity Tester Design**
   - **KO Meta**: 배터리 텔레메트리 / 배터리 잔량 테스터 설계
   - **EN Meta**: BATTERY TELEMETRY / BATTERY CAPACITY TESTER DESIGN
   - **Title**: *Development of a Multi-Battery SOC Tester with OCV-CCV Dynamic Compensation*

10. **OLED Fabrication & Characterization**
    - **KO Meta**: 반도체 소자 / OLED 공정 및 전기광학 특성 분석
    - **EN Meta**: Device Physics / OLED Fabrication & Characterization
    - **Title**: *ITO-based OLED Device Fabrication & Optoelectronic Performance Analysis*

11. **AI Context Management** (`semi`, `biz`)
    - **KO Meta**: 소프트웨어 / AI 컨텍스트 관리
    - **EN Meta**: Software / AI Context Management
    - **Title**: *Context Relay: Zero-Loss Handover System for AI Coding Assistants*

12. **Kkomsubuilder Content & Analytics Engine** (`biz`)
    - **KO Meta**: 크리에이터 & 데이터 / 테크 커리어 미디어 성장 엔진
    - **EN Meta**: Creator & Data / Tech Career Media Growth Engine
    - **Title**: *Kkomsubuilder (@kkomsubuilder): Content Product Growth & Analytics Pipeline*

13. **2001Runners Community & Partnerships** (`biz`)
    - **KO Meta**: 커뮤니티 & 브랜드 파트너십 / 스포츠 BD 및 리텐션 설계
    - **EN Meta**: Community & Brand Partnerships / Sports BD & Retention Design
    - **Title**: *2001Runners: Running Community Leadership & Global Sports Brand Partnerships*

14. **Huam-dong Local Commerce Revitalization** (`biz`)
    - **KO Meta**: 로컬 마케팅 & 이해관계자 조율 / 오프라인 제휴 캠페인
    - **EN Meta**: Local Marketing & Stakeholder Alignment / Offline Partnership Campaign
    - **Title**: *Huam-dong Local Commerce Revitalization: Multi-Stakeholder Coordination & Cafe Tour Campaign*

---

<!-- merged from .antigravity_rules -->
# Portfolio Website Builder V2 - Antigravity Harness Rules

> **"생각은 아웃소싱할 수 있지만, 이해는 아웃소싱할 수 없습니다."**  
> 이 가이드라인은 Portfolio Website Builder V2 프로젝트에서 에이전트(Antigravity)와 협업할 때 컨텍스트 오버헤드와 토큰 낭비를 줄이고, 정확하고 일관된 고품질 코드를 한 번에 작성하도록 제어하는 **하네스(Harness) 설계서 및 행동강령**입니다.

---

## 1. 프로젝트 핵심 원칙 (Project Core Principles)

1. **기술 스택 제약 (Strict Tech Stack)**:
   - **HTML5 (Semantic)** + **Vanilla CSS** + **Pure Vanilla JavaScript (ES6+)**.
   - Tailwind CSS, React, Next.js 등 외부 프레임워크나 UI 라이브러리는 **절대 사용하지 마십시오**.
   - 모든 스타일은 `index.css`에 관리하고, 동적 상호작용은 `main.js`에 구조적으로 작성합니다.

2. **디렉토리 구조 (Directory Convention)**:
   - 루트 디렉토리: `index.html` (루트 리다이렉트), `index.css` (스타일 및 테마), `main.js` (애플리케이션 로직)
   - 빌드 및 템플릿: `scripts/build.js`, `src/embeddingHelper.js`, `src/templates/`
   - 구조화 데이터 DB: `data/projects/*.json`, `data/blog/{new,old}/*.json`에 모든 프로젝트 및 블로그 데이터를 격리합니다.
   - 원천 아카이브: `projects/` 디렉토리에 학부 원본 `.md`/`.pdf` 백업을 보관합니다.

3. **토큰 절약 및 스코프 최소화 (Context Control)**:
   - 불필요한 대용량 파일 탐색을 금지합니다. 수정 및 분석이 필요한 파일만 타겟하여 `view_file` 또는 `replace_file_content`를 호출하십시오.
   - 빌드 폴더, `.git/`, `node_modules/` 등의 디렉토리는 읽지 마십시오.

4. **콘텐츠 스타일 제약 (No Decorative Emojis/Icons)**:
   - 프로젝트 본문, 제목, 소제목, 인용구 등 모든 웹사이트 콘텐츠 영역에 시각적 정돈을 해치고 가독성을 떨어뜨리는 장식용 이모지(예: 📊, 🔬, 💡, 🚀 등)나 무분별한 아이콘을 절대 사용하지 마십시오. 오직 텍스트 위주로 미니멀하고 차분한 톤앤매너를 유지하십시오.


---

## 2. 로컬 위키 관리 및 연동 행동강령 (Local Wiki Management Protocol)

이 프로젝트에서 로컬 위키 등록 또는 관리 요청이 있을 시, 에이전트는 아래 규칙을 최우선 행동강령으로 준수해야 합니다.

1. **로컬 디렉토리 직접 연동 우선 (Obsidian API Fallback)**:
   - Obsidian Local REST API MCP 서버 연결이 유휴(Idle)이거나 오류(Connection Refused 등)가 발생할 가능성이 높으므로, 로컬 위키 저장 디렉토리인 `/Users/oasunryo/문서/Antigravity/creator/wiki/`로 **마크다운(`.md`) 파일을 직접 생성하거나 복사/이동하는 방식으로 우선 관리**합니다.
   
2. **트러블슈팅 및 가이드 갱신 자동화**:
   - 사용자와의 인터랙션(자동화 스크립트 트러블슈팅, API 오류 극복 등)을 통해 획득한 핵심 지식이나 해결책은 반드시 프로젝트 내 `docs/troubleshooting_and_dev_guide.md`에 실시간으로 반영(수정 또는 추가)하여 지식을 지속해서 동기화해야 합니다.

3. **명명 규칙 준수**:
   - 위키 폴더 내의 파일명은 영문 소문자와 언더스코어(`_`) 조합을 기본으로 사용합니다 (예: `portfolio_demo_recording_guide.md`).

---

## 3. 에이전트 행동 지침 (Agent Action Guardrails)

1. **부탁 대신 제약 조건 준수 (Constraint-Driven)**:
   - 자연어의 "예쁘게 짜달라"는 모호한 요구 대신, 기능 명세와 마크업/CSS 컨벤션을 준수하여 정밀하게 코딩하십시오.
   - CSS 수정 시, 기존 디자인 시스템(컬러 셋, 반응형 레이아웃 등)의 일관성을 깨뜨리지 않고 HSL 변수나 미리 정의된 CSS 변수를 적극 활용합니다.

2. **단일 책임 목표 (Single-Responsibility Action)**:
   - 여러 기능을 한 번에 고치려 하지 마십시오. 하나의 기능 추가/수정이 완벽하게 작동하는지 검증한 뒤 다음 태스크로 진행하십시오.
   - 코드를 바꾼 후에는 브라우저 렌더링 결과나 에러 로그를 꼼꼼히 확인하고 자기 디버깅(Self-debugging)을 거쳐 최종 완료를 보고하십시오.

3. **명확하고 정량적인 보고 (Conciseness & Honesty)**:
   - 작업 결과 보고는 정성적 수식어("완벽하게", "결함 없이" 등)를 배제하고, 변경된 파일 명세와 구체적으로 동작하는 핵심 코드 블록만 간결하게 요약하십시오.
   - 결정이 필요한 아키텍처나 UI 디자인 시안은 장황하게 설명하지 말고, 2~3가지 핵심 대안의 장단점을 명확한 비교표로 만들어 제시하십시오.


## Context & Style Auto-Sync Rule (Always-On)
- **Latest Snapshot**: `docs/CONTEXT_SNAPSHOT.md`
- **Automatic Sync Without Explicit Prompt**: Whenever the user shares new career/portfolio directions, updated project metrics, design decisions, or self-written prose in any conversation, proactively and automatically update `docs/CONTEXT_SNAPSHOT.md` (and `AGENTS.md` if applicable) without waiting for explicit permission.
