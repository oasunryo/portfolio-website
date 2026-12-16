# [Technical Whitepaper] Engineering a Resume into a System Architecture
> **Figma-Style Interactive Semiconductor Portfolio System Design & Troubleshooting Log**
> **Creator: Oh Jun-seo (Scheduled to join Amkor Technology, Inc.)**

---

## 1. Overview and Design Intent (Executive Summary)

### 1.1 "A resume should be a well-designed, operating system prototype."
Traditional text-heavy resumes or standard scrolling web portfolios are limited in showing numerous projects and technical capabilities organically. In particular, the semiconductor back-end (Packaging & Test) field is a discipline where various process steps and complex design conditions are closely intertwined.

This project started with the question: **"What if my technical capabilities and project history were visualized as a precise diagram, like a 3-stage semiconductor process blueprint?"** By porting the **canvas UI aesthetics of Figma and FigJam**—the design industry standard collaboration tools—into a web browser environment, I designed and implemented a **[Dynamic Interactive Portfolio System]** that allows hiring managers and fellow engineers to explore my capabilities multi-dimensionally.

---

## 2. System Architecture & Tech Stack (System Architecture)

To achieve optimal response times and flawless browser compatibility, heavy runtime dependencies on external frameworks (React, Vue, etc.) were boldly removed, and the core rendering system was built from scratch in a **Zero-Dependency (Pure HTML5, Vanilla CSS, Clientside JavaScript)** environment.

### 2.1 Architecture Module Diagram
The entire web portfolio operates with three core modules organically exchanging data as follows:

```mermaid
graph TD
    A["Left Sidebar (Navigation Tree)"] -->|1. Hover/Click Project| B["Right Canvas (Figma Blueprint Workbench)"]
    A -->|2. Request Detailed Info| C["Side Peek Panel (Detail Peek View)"]
    B -->|3. Card Scaling & Zoom Focusing| C
    D["Central Status Management & Resize Engine (main.js)"] -->|Dynamic Coordination| B
    D -->|Multilingual Dynamic Mapping| A
```

### 2.2 Folder Data Schema
All data structures are separated into a tree structure within an independent module (`projectsData.js`), making text modifications and multilingual expansion highly flexible without modifying the HTML markup.
* **Project Data Schema Example**:
  ```javascript
  {
    id: 1,
    title: "Improving Wire Bonding Capillary Reliability",
    stage: 1, // Stage 1: HW & Analog
    skills: ["matlab", "rca", "troubleshooting", "github"],
    date: "26.05 – 26.05",
    // ...
  }
  ```

---

## 3. Key Implementation Features (Key Implementation Features)

### 3.1 Figma 3-Stage Process Flow Grid Layout
Instead of listing the nine undergraduate projects linearly, they were arranged in a grid inside three unique "Figma Component Set (❖)" bounding boxes matching the process levels: **Stage 1 (Basic HW), Stage 2 (Digital & Analysis), and Stage 3 (OSAT & Back-End Practice)**.

* **Figma Dashed Border & Badge Implementation (CSS)**:
  ```css
  .figma-component-set {
    position: relative;
    border: 2px dashed #9333EA; /* Figma's signature purple component set dashed line */
    border-radius: 16px;
    background-color: rgba(147, 51, 234, 0.02); /* Subtle purple tint background */
    padding: 32px 24px 24px 24px;
    display: flex;
    justify-content: center; /* Centers items even in 4-2-3 asymmetric structures */
    gap: 20px;
  }
  .figma-label {
    position: absolute;
    top: -12px;
    left: 16px;
    background: #9333EA;
    color: #FFF;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 4px;
  }
  ```

### 3.2 Real-time Micro Hovering Link (Hover Highlight Connection)
The moment a user hovers over a project list item in the left tree view, the corresponding project block card (`.project-block-card`) on the right is highlighted and elevated, while other elements are naturally blurred and dimmed, preventing the user from getting lost in the canvas.

```javascript
// Project Hover Highlight Connection (main.js)
const projectListItems = document.querySelectorAll('.list-item[data-target-proj]');
projectListItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    const projId = item.getAttribute('data-target-proj');
    if (!projId) return;

    if (cardContainer) cardContainer.classList.add('skills-filtering');
    allCards.forEach(c => {
      if (c.id === `proj-card-${projId}`) {
        c.classList.add('skill-matched'); // Highlight target card
      } else {
        c.classList.remove('skill-matched'); // Blur/dim non-target cards
      }
    });
  });

  item.addEventListener('mouseleave', () => {
    if (cardContainer) cardContainer.classList.remove('skills-filtering');
    allCards.forEach(c => c.classList.remove('skill-matched'));
  });
});
```

### 3.3 Intelligent Auto Zoom-Fitting Engine (Dynamic Aspect Scaler)
To solve the critical UX issue where the right canvas was cropped during viewport resizing on various devices or browsers, a scale transformation formula was established to resize the entire workbench proportionally to the viewport size.

$$\text{zoomRatio} = \min\left(\frac{\text{Viewport Width} - \text{Sidebar Width}}{\text{Canvas Target Width}}, \frac{\text{Viewport Height} - \text{TopBar Height}}{\text{Canvas Target Height}}\right)$$

```javascript
// Dynamic scale adjusting engine
const fitCanvasToViewport = () => {
  const sidebarWidth = window.innerWidth <= 1024 ? 0 : 340;
  const availableWidth = window.innerWidth - sidebarWidth - 64; // Secure margin
  const availableHeight = window.innerHeight - 100;

  const targetWidth = 1420; // Baseline total width of 3 component sets
  const targetHeight = 840;

  const scaleX = availableWidth / targetWidth;
  const scaleY = availableHeight / targetHeight;
  let zoomRatio = Math.min(scaleX, scaleY);

  // Set limits for max zoom and establish lower boundary protection
  zoomRatio = Math.max(0.4, Math.min(zoomRatio, 1.1));

  if (cardContainer) {
    cardContainer.style.transform = `translate(-50%, -50%) scale(${zoomRatio})`;
  }
};
```

---

## 4. Troubleshooting Log (Troubleshooting Log)

This log documents challenging constraints faced during development and QA, along with the detailed problem-solving processes designed to overcome them.

### 🚨 Case 1: Collapse of 2nd & 3rd-Level Nested Folder Tree Views
* **Symptoms**: The top-level root folders operate normally, but when nested folders (e.g., `Hardware Competency`, `Excellence L3`) are collapsed, only the arrow icon rotates, while child text elements spill out without being hidden from the screen.
* **Root Cause Analysis**: 
  - To prevent skill tooltip speech bubbles from being visually cropped by the parent canvas box, a pseudo-state CSS rule `.tree-toggle:checked ~ .tree-children-wrapper .tree-children { overflow: visible !important; }` had been implemented.
  - However, because a **descendant combinator (space)** was used in the selector, the moment a level-1 folder was checked, the `overflow` property of all descendants in level-2 and level-3 tree structures was forcibly inherited as `visible`.
  - As a result, even though the heights of sub-folders were reduced to `0fr` by grid transitions, a critical logical bug emerged where content remained exposed outside the box due to the forced `overflow: visible`.
* **Resolution (Direct Child Selector)**:
  - To prevent property pollution from spreading to lower tiers, the selector was refined to use a **direct child combinator (` > `)**.
  - **As-Is**: `.tree-toggle:checked ~ .tree-children-wrapper .tree-children`
  - **To-Be**: `.tree-toggle:checked ~ .tree-children-wrapper > .tree-children`
  - This ensures that when level 1 is opened, level 2 and 3 child trees remain fully dependent on their individual checkbox states, allowing hidden states (`overflow: hidden`) to behave correctly.

---

### 🚨 Case 2: Multi-Language (KO/EN) Translation Translation Engine Leak
* **Symptoms**: Clicking the language toggle (KO/EN) successfully translates left-side skill information, but the component set headers (Stage 1, 2, 3) on the canvas remain fixed in Korean instead of changing to English.
* **Root Cause Analysis**:
  - To prevent rendering overhead, the existing translation update script was hardcoded to loop only within the `#pane-skills [data-ko]` query range.
  - Consequently, translation mapping for the newly implemented Figma header `.figma-label` tags outside of `#pane-skills` was completely bypassed.
* **Resolution**:
  - Removed the restrictive query filter and redesigned the multi-language mapping loop to target the **entire document domain (`[data-ko]`)** as a baseline.
  - **As-Is**: `document.querySelectorAll('#pane-skills [data-ko]')`
  - **To-Be**: `document.querySelectorAll('[data-ko]')`
  - Now, all component set header badges across the screen translate dynamically to their multi-language data attributes (`data-en`) in real-time.

---

### 🚨 Case 3: Scroll Position Caching Bug in Side Peek Panel Detailed View
* **Symptoms**: After scrolling down to read the detailed description of a specific project, closing the modal, and opening a new project, the detail panel opens at the same scrolled-down position from the previous project.
* **Root Cause Analysis**:
  - The detailed description container `.side-peek-body` element shares the same DOM node, with only the internal HTML content being replaced dynamically.
  - Even when new content was injected, the browser retained the cached `scrollTop` coordinates of the node, omitting scroll reset.
* **Resolution**:
  - Added an explicit line to reset the scroll height to 0 within the optimal interval timing when the `openSidePeek` rendering function is invoked.
  ```javascript
  const sidePeekBody = document.querySelector('.side-peek-body');
  if (sidePeekBody) sidePeekBody.scrollTop = 0; // Immediately restore to top
  ```

---

## 5. Conclusion & Recommendations for Junior Engineers

This web portfolio successfully optimized and slimmed down **about 620 lines of source code** by removing complex dragging operation modules and the bottom-right minimap element. In their place, Figma's design aesthetics and organic dynamic micro-interactions were implemented to deliver a more refined and polished UX.

### Advice for Aspiring 3rd and 4th-Year Engineers:
1. **Focus on engineering a "user-centric experience" rather than simply listing tech stacks.**
   - No matter how great a project is, it loses value if the reviewer cannot understand it at a glance. Layout, responsiveness, and visual hierarchy are themselves the first filters that demonstrate your technical depth.
2. **Be obsessive about minor exception handling and edge cases.**
   - Tiny bugs like cropped screens, tangled nested folder structures, or leftover scroll values ultimately determine the perceived reliability of a product. Meticulous troubleshooting logs are a powerful differentiator that will set you apart from other junior candidates.
