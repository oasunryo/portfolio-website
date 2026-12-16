#portfolio Website Demo Recording Guide

This is a local wiki compiling the entire process of creating a functional demonstration video of the portfolio website by combining the `demo.js` automation script and the Tella screen recording tool.

---

## 1. Prerequisite Checklist

| Item | Description |
|---|---|
| **Node.js** | Script execution runtime. Verify installation with `node --version` |
| **Playwright** | Library for controlling Chromium browser. Already included in `package.json` |
| **Tella (or QuickTime)** | screen recording tool for macOS |
| **portfolio Site** | Must be pre-deployed on Vercel or similar hosting services |

> ⚠️ If the `node_modules` folder does not exist, run `npm install` first to install Playwright.

---

## 2. Pre-Recording Checkpoints

### 2-1. Unify Screen Resolution
- For recording quality, set your macOS display resolution to **1280 x 800**, or fix the capture region in your recording tool to 1280 x 800.
- The browser viewport in `demo.js` is configured identically:
  ```js
  [[1_Projects/2026-06-05-safari-viewport-blur-opt-1aea8b57/implementation_plan|viewport]]: { width: 1280, height: 800 }
  ```

### 2-2. Block Distractions
- Enable `System Settings ➔ Focus ➔ Do Not Disturb` on macOS.
- Ensure that notifications from Slack, KakaoTalk, or system banners do not pop up during recording.

### 2-3. Launch Tella & Prepare to Record
1. Open the **Tella** app.
2. Select your preferred recording method: capture region or full screen.
3. **Leave it in a standby state** before hitting the record button (the red button).

---

## 3. How to Run the Script

### 3-1. Navigate to Project Directory in Terminal

```bash
cd /Users/[[1_Projects/2026-06-11-pdf-ipp-users-oasunryo-348b77f4/implementation_plan|oasunryo]]/Documents/Antigravity/portfolio_webstie_builer_v2
```

### 3-2. Execute Demo Script

```bash
node demo.js
```

Upon execution, **Playwright will automatically open a Chromium browser window**, and the terminal will output the following message:

```
🎬 Starting portfolio demo [[1_Projects/2026-06-05-integrate-ppt-automation-73ad396e/implementation_plan|automation]]...
Chrome window opened. Once ready to [[1_Projects/2026-06-05-add-manual-start-trigger-a9832b07/implementation_plan|start]] recording, type "시작" (Start) and press Enter to proceed:
```

### 3-3. Start Tella Recording & Type “Start”

1. Once the browser window opens, **click the Tella record button first**.
2. Once recording starts, **return to the terminal**, type `시작` (meaning Start), and press **Enter**.
3. The script will wait for 15 seconds and then automatically start mouse actions and scrolling.

> 💡 The 15-second waiting time is a cushion period to let the recording tool stabilize and capture the intro scene (empty home screen) cleanly.

---

## 4. Demo Scenario Flow (Scene Construction)

This is the fully automated scenario that executes after typing “Start”.

### 📍 Scene 1 — Home Page Entry
- Opens the home screen (`/ko/index.html`) to display the initial state.
- Hover the cursor over social icons (LinkedIn, Email, GitHub, etc.) sequentially to demonstrate the **tooltip hover behavior**.

### 📍 Scene 2 — Career & Education Scroll
- Slowly scrolls down the page to show the career/education timeline section.

### 📍 Scene 3 — Dark Mode Toggle
- Clicks the `☀️/🌙` button in the top right to demonstrate transitions: **Light ➔ Dark ➔ Light mode**.

### 📍 Scene 4 — Language Transition (KO ↔ EN)
- Clicks the language switch button to change from **Korean ➔ English**, scrolls the English screen, and returns to Korean.

### 📍 Scene 5 — Projects Page
- Navigates to the **Projects** tab in the top navigation bar.
- Hover over the project cards sequentially to demonstrate the blur overlay effect.
- Clicks the first project card to open the **slide-in detail panel (Side Peek modal)**, scrolls smoothly inside, and closes it.

### 📍 Scene 6 — Blog Page (Focus Demonstration of Key Features)
Demonstrates the following features sequentially on the blog page:

1. **Category Filtering**  
   - Clicks the `Semiconductor` button ➔ scrolls to show the list filtered for that category.  
   - Clicks the `All` button to reset the list.

2. **Pagination (Navigate to Page 2)**  
   - Scrolls smoothly to the pagination UI at the bottom.  
   - Clicks the `2` page button to load the next page's post list.

3. **Open Blog Post**  
   - Clicks the first post on page 2 to navigate to the detail page.

4. **Demonstrate Share & Copy Buttons**  
   - Clicks the **Share and Copy** button at the top of the post to show the dropdown menu (Share on LinkedIn, Email, Copy Markdown) for 2 seconds.

5. **Recommend Posts (Read Other Posts) Hover Demo**  
   - Scrolls the post body to reach the **Read Other Posts** section at the bottom.  
   - Hover the mouse over the three recommended cards sequentially to show **hover effects (zoom/blur)**.

6. **Navigate to Another Post**  
   - Clicks the first recommended card to transition smoothly to a new post detail page.

### 📍 Wrap-up — Return to Home
- Returns to the home page to finish the demo.
-The terminal displays: `✅ Demo completed! Please stop Tella recording.`

---

## 5. What to Do After Recording

1. Click the **Stop Recording** button in Tella.
2. Export the video. Recommended settings:
   - Resolution: **1080p (1920x1080)** or **720p**
   - Format: **MP4 (H.264)**
3. The browser window remains open after the script ends, so **close it manually.**

---

## 6. Key Troubleshooting

### 📌 T-1. "Cannot find module 'playwright'" Error on Script Execution
- **Cause:** `node_modules` is not installed.
- **Resolution:** Run the `npm install` command first.

### 📌T-2. Nothing Happens After Typing “Start”
- **Cause:** If any value other than `시작` (e.g., spaces, pressing enter empty) is entered, the script exits with `process.exit(1)`.
- **Resolution:** Type exactly `시작` in the terminal and press **Enter**.

### 📌 T-3. Timeout Error When Clicking a Post on Blog Page 2
- **Cause:** Playwright times out waiting to click page 1 elements hidden by pagination (display: none).
- **Resolution:** Use the **`.list-item:visible a`** selector in `demo.js` instead of `.list-item a`. (Implemented in the current version)

### 📌 T-4. Screen Jumps Instantly to Bottom When Clicking Pagination
- **Cause:** Playwright's `scrollIntoViewIfNeeded()` moves directly to the element position without animation.
- **Resolution:** Calculate the absolute Y-coordinate of the element using `page.evaluate()`, then scroll smoothly using a custom `smoothScroll()` function. (Implemented in the current version)

### 📌 T-5. Share Dropdown Closes Instantly on Scroll
- **Cause:** Scroll events or document click events trigger a global handler that closes dropdowns.
- **Resolution:** Introduce a sufficient `wait(2000)` delay after clicking the share button before calling `smoothScroll` to allow viewers time to see the dropdown.

---

## 7. `demo.js` Script Structure Summary

```
demo.js
├── Configuration Values
│   ├── PAGE_TIMEOUT = 60000ms
│   └── BASE_URL = Vercel Deployment Address
├── Utility Functions
│   ├── wait(ms)           — Wait for a specified duration
│   ├── smoothScroll()     — Custom easeInOutCubic scroll
│   ├── scrollToTop()      — Smooth scroll to top
│   ├── smoothClick()      — hover → pause → click
│   └── safeHover()        — Safe hover that skips if element is missing
└── Main Scenario (IIFE)
    ├── Initialize browser/[[1_Projects/2026-06-04-context-post-processing-stt-4e338398/implementation_plan|context]] & inject cursor image
    ├── Wait for "시작" input → 15-[[1_Projects/2026-06-15-implementation-plan-second-bra-1e40e479/implementation_plan|second]] cushion time
    ├── Execute Scene 1–6 sequentially
    └── Return to Home screen & display completion message
```

---

## 8. Common Commands

```bash
# Execute script (start demo)
node demo.js

# Reinstall dependencies
npm install

# Check deployed site
open https://portfoliowebstiebuilerv2.vercel.app
```

---

*First Written: 2026-06-05*  
*Version: v2 (Includes blog pagination/filters/sharing/recommended posts scenarios)*