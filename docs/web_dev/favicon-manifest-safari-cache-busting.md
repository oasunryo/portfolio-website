# Multi-Platform Favicon and App Icon Configuration Guide for Static Compilations (Favicon & Web App Manifest)

## 📌 Overview
This document defines configuration strategies for static sites to display high-quality icons when added to browser bookmarks or mobile home screens (iOS/Android), and specifically to neutralize Safari's aggressive favicon caching bugs.

---

## 1. Standard Icon Specifications for Multi-Platform Support
To ensure compatibility across modern web environments, mobile devices, and PC browsers, the following five asset specifications are required:

| Resolution (Size) | File Format | Tag Type (Rel Attribute) | Target Platform / Purpose |
| :--- | :--- | :--- | :--- |
| **Scalable (Vector)** | `SVG` | `rel="icon"` | Modern desktop browsers (Primary) |
| **32 × 32** | `PNG` | `rel="alternate icon"` | Legacy PC browser tab view fallback |
| **180 × 180** | `PNG` | `rel="apple-touch-icon"` | iOS (Safari) Add to Home Screen icon |
| **192 × 192** | `PNG` | Declared in `manifest.json` | Android (Chrome) Home Screen shortcut |
| **512 × 512** | `PNG` | Declared in `manifest.json` | Android (Chrome) Web App Splash Screen |

---

## 2. Resolving the Safari Favicon Caching Issue (Cache Busting)
- **Problem**: Safari has a bug (Aggressive Cache) where if a favicon fails to load even once when accessing a domain, it indefinitely caches that error state (no icon) locally.
- **Solution**: Append a version parameter (`?v=1.0.1`) to the end of the favicon resource filename or query string to force the browser to redownload the latest resource.
  ```html
  <link rel="icon" type="image/svg+xml" href="/logo/favicon.svg?v=1.0.1">
  <link rel="alternate icon" type="image/png" href="/logo/favicon-32x32.png?v=1.0.1">
  <link rel="apple-touch-icon" sizes="180x180" href="/logo/apple-touch-icon.png?v=1.0.1">
  ```

---

## 3. Web App Manifest (`site.webmanifest`) Setup Rules
Declare JSON metadata to allow the site to operate in standalone mode (like an app) when using "Add to Home Screen" on Android and mobile Chrome browsers.
```json
{
  "name": "Junseo Oh | Electrical Engineering & Semiconductor Engineer Portfolio",
  "short_name": "Junseo Oh Portfolio",
  "start_url": "/en/index.html",
  "display": "standalone",
  "background_color": "#fcfbf9",
  "theme_color": "#c2410c",
  "icons": [
    {
      "src": "/logo/android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/logo/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```
> [!NOTE]
> The `src` paths inside the manifest must be absolute paths relative to the site's root domain (`/logo/...`) so that devices can resolve the resources correctly regardless of subpage depth.

---

## 4. Static Build System (`build.js`) Relative Path Substitution Strategy
In a static build environment without a framework, we must prevent header resource links from breaking when multilingual subpages (`/ko/`, `/en/`) and blog subpages (`/ko/blog/[slug]/index.html`) have different depths.

1. **Template Definition**: Declare paths as absolute in the shared template (`templates/head.html`).
   ```html
   <link rel="icon" type="image/svg+xml" href="/logo/favicon.svg?v=1.0.1">
   <link rel="manifest" href="/site.webmanifest">
   ```
2. **Build-Time Substitution**: Compute `../` based on the file depth (`depth`) in the builder script (`build.js`) compile function, then substitute absolute resource paths with relative variables (`${relPath}`).
   ```javascript
   const relPath = '../'.repeat(depth);
   let head = headTpl
     .replace('href="/logo/favicon.svg?v=1.0.1"', `href="${relPath}logo/favicon.svg?v=1.0.1"`)
     .replace('href="/site.webmanifest"', `href="${relPath}site.webmanifest"`);
   ```
