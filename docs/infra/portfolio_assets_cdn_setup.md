# GitHub + jsDelivr CDN Image Hosting Architecture Guide

This document outlines the configuration and usage of the `GitHub + jsDelivr CDN` image hosting environment established to optimize web portfolio performance and reduce Git repository sizes.

---

## 1. Architecture Overview
To keep the primary web hosting (Vercel) size light and deliver images quickly to users globally, image assets are stored in a separate public repository and served through a CDN cache server.

- **Source Asset Repository**: [oasunryo/portfolio-assets](https://github.com/oasunryo/portfolio-assets) (Public)
- **Global Acceleration CDN**: `jsDelivr` (A free, global open-source CDN service)

---

## 2. CDN URL Conversion Formula
After uploading images to the asset repository, use the following formula to construct the CDN URL for your blog data or markdown content:

$$\text{CDN URL} = \text{https://cdn.jsdelivr.net/gh/[GitHub_Username]/[Repository_Name]@[Branch]/[File_Path]}$$

### Production Mapping Example
- **GitHub Upload Path**: `blog/2026-05-08-amkor-osat-interview-prep/sample_chart.png`
- **Converted jsDelivr CDN URL**:
    ```text
    https://cdn.jsdelivr.net/gh/oasunryo/portfolio-assets@main/blog/2026-05-08-amkor-osat-interview-prep/sample_chart.png
    ```

---

## 3. Web Page HTML Markup Template
This is the standard HTML pattern used to insert images in the `content`/`prose` area of blog posts or project descriptions, optimized for web performance metrics (LCP, CLS):

```html
<div class="post-image-container" style="text-align: center; margin: 1.5rem 0;">
  <img src="https://cdn.jsdelivr.net/gh/oasunryo/portfolio-assets@main/blog/[post-folder]/[filename].webp" 
       alt="Visual description" 
       loading="lazy" 
       style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);">
  <span class="image-caption" style="display: block; font-size: 0.85rem; color: #888; margin-top: 0.5rem;">
    Figure X. Detailed description caption
  </span>
</div>
```

---

## 4. Cache Busting Tips
If you overwrite or update an image at the same path, older versions may still display due to CDN caching. You can bypass the cache by appending a version identifier or hash parameter to the URL:
- **Example**: `https://cdn.jsdelivr.net/gh/oasunryo/portfolio-assets@main/blog/sample_chart.png?v=1.0.1`
