# CSS Layout Tips

## Optical Vertical Alignment of Inline SVG Icons

### Issue
When placing small inline SVG icons next to text inside flex containers using `display: flex; align-items: center;` or `display: inline-flex; align-items: center;`, the icons often appear vertically misaligned (optically higher than the text). This happens because font glyphs (especially capital letters or numbers) sit on the text baseline and do not occupy the entire line box height, causing the mathematical center aligned by flexbox to look higher than the optical center of the characters.

### Solution
Apply a small vertical shift to the SVG element to achieve perfect visual alignment.
```css
/* Example offset adjustment */
.your-flex-container svg {
  position: relative;
  top: 1px; /* Adjust 0.5px ~ 1.5px depending on font metrics and icon size */
}
```

This ensures the icon's visual weight aligns with the text's x-height or baseline cleanly.
