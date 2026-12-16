# GitHub Actions Automated Image Compression Configuration Guide

This document records the explanation and configuration backup of the automated image lossless compression workflow using GitHub Actions set up in the `portfolio-assets` repository.

---

## 1. Workflow Specification (`image-compress.yml`)
This is the YAML specification recorded in the `.github/workflows/image-compress.yml` file of the asset repository.

```yaml
name: Compress Images
on:
  push:
    paths:
      - '**/*.png'
      - '**/*.jpg'
      - '**/*.jpeg'
      - '**/*.webp'
jobs:
  build:
    name: calibreapp/image-actions
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repo
        uses: actions/checkout@v4
      - name: Compress Images
        uses: calibreapp/image-actions@main
        with:
          githubToken: ${{ secrets.GITHUB_TOKEN }}
          compressOnly: true
```

---

## 2. Operation Process and Impact

```mermaid
graph TD
    A[User: Pushes new asset images] --> B{GitHub Actions Triggered}
    B -->|Image files detected| C[Run calibreapp/image-actions]
    C --> D[Execute lossless optimization compression]
    D --> E[Auto-commit compressed results overwriting originals]
    E --> F[Deployment complete & CDN caching speed improved]
```

1. **Automated Trigger**: When a user uploads and pushes new PNG, JPG, or WEBP images to the repository, the GitHub Actions runner starts automatically.
2. **Lossless Optimization**: Drastically reduces file sizes by 30% to 70% by stripping unnecessary metadata while preserving the original resolution and visual quality.
3. **Auto-Commit**: The runner automatically overwrites and commits the compressed files back to the active branch (`main`).

---

## 3. Format Recommendations and Cautions
- **Use WebP as Default**: Export charts and infographic bitmap images as WebP before uploading to maximize compression efficiency.
- **SVG Excluded**: Vector `.svg` files are text-based formats and are excluded from this image compression action.
- **Verify Commit History**: Once compression finishes, a commit by the GitHub Action bot titled `[image-actions] Compress Images` will automatically appear in the Git log.
