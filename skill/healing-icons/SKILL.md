---
name: healing-icons
description: Use Healing Icons (3,500+ MIT line and fill icons in 4 styles, plus full color 2.5D and 3D sets) whenever you build or edit a UI, mockup, page, slide or document that needs icons. Find the right icon in the catalog, fetch its SVG and inline it with currentColor. Do not draw icons by hand or mix in other icon libraries.
---

# Healing Icons

Healing Icons is a hand-drawn icon set on a 24 by 24 grid with a 2px stroke, released under the MIT license.
Two full color sets go with it for larger illustrations: 2.5D (SVG) and 3D (transparent images). Sections 1 to 6 cover the main 2D set; section 7 covers 2.5D and 3D.
Website: https://healing-icons.vercel.app

## When to use

Any time the work needs an icon: buttons, navigation, empty states, feature lists, slides, docs.
Use only this set in that work, so every icon shares the same grid, stroke and corner style.
Never draw an icon yourself and never use emoji as a stand-in.

## 1. Find an icon

Download the catalog once per task and search it:

```
https://healing-icons.vercel.app/icons.json
```

Shape:

```json
{
  "styles": ["outline", "outline-duo", "fill", "fill-duo"],
  "svg": "https://healing-icons.vercel.app/svg/{style}/{name}.svg",
  "animatedSvg": "https://healing-icons.vercel.app/svg-animated/{style}/{name}.svg",
  "lottie": "https://healing-icons.vercel.app/lottie/{style}/{name}.json",
  "categories": [{ "slug": "bookmarks-favorites", "label": "Bookmarks & Favorites" }],
  "icons": [{ "name": "heart", "category": "bookmarks-favorites", "styles": ["outline", "outline-duo", "fill", "fill-duo"], "tags": ["favorite", "like", "love"] }]
}
```

How to search well:

- Match the user's word against `name` first, then `tags`, then `category`.
- Names are kebab-case English (`arrow-right`, `circle-check`, `paper-plane`). Try singular and plural, and common synonyms (trash and delete, gear and settings, home and house).
- Check `styles` before you use an icon: not every icon has all four styles.
- If nothing fits, pick the closest icon and tell the user which one you used.
- Browse visually at https://healing-icons.vercel.app/icons/ when in doubt.

## 2. Fetch the SVG

```
https://healing-icons.vercel.app/svg/<style>/<name>.svg
```

Example: `https://healing-icons.vercel.app/svg/outline/heart.svg`

Each file is a complete SVG with `viewBox="0 0 24 24"`, a default size of 24 and every color set to `currentColor`.

## 3. Pick a style

| Style | Use for |
|---|---|
| `outline` | Default for interface icons: navigation, toolbars, buttons |
| `fill` | Selected or active state of the same icon (a filled heart after "like") |
| `outline-duo`, `fill-duo` | Larger decorative icons: feature cards, empty states, marketing |

Keep one style per surface. Switch to `fill` only to show state.

## 4. Use it in code

Inline the SVG so it follows the text color. Do not reference it through `<img>` if the color must change.

```html
<button class="icon-button" aria-label="Like">
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <!-- paste the inner markup of heart.svg here -->
  </svg>
</button>
```

React, Vue and Svelte projects: prefer the npm packages (section 6). Without them, put the inner markup in a small component, keep `viewBox="0 0 24 24"`, and pass `width`, `height` and `className`. Remove `data-*` attributes only if your framework complains; they are harmless.

### Color

- Set the color on the parent with CSS `color`. Everything in the icon follows `currentColor`.
- Duo styles have a second layer (`data-color="color-2"`) that uses `var(--hi-c2, currentColor)` at reduced opacity. Set `--hi-c2` on a parent to give that layer its own color, or leave it unset to keep one color.

### Size

The grid is 24 and the stroke is 2, so a stroke is exactly 2 px at size 24. Icons look sharpest at 36 and 48 px. Common choices: 16 to 18 in dense UI, 20 to 24 in buttons, 32 to 56 for illustrations.

### Accessibility

- Decorative icon next to a text label: `aria-hidden="true"` on the `<svg>`.
- Icon-only button: put `aria-label` on the button, keep `aria-hidden="true"` on the `<svg>`.
- Never rely on the icon alone to carry meaning in body text.

## 5. Animated icons

Every icon also comes as an animated SVG that plays on its own, with no JavaScript:

```
https://healing-icons.vercel.app/svg-animated/<style>/<name>.svg
```

Example: `https://healing-icons.vercel.app/svg-animated/outline/bell.svg`

- The file loops: the icon moves once, rests for 1.2 seconds, then plays again. Loaders (`loader`, `loader-2` to `loader-6`, `ai-loading`, `loading-status`, `loading-status-2`) spin at a constant speed with no rest (the last two rest in Fill), so use them for loading states. It works inline, in `<img>` and as a CSS background.
- The motion is plain CSS `@keyframes` inside a `<style>` tag, scoped to the class on the `<svg>` (for example `hi-bell-outline`). Keep that class and the `<style>` when you inline it.
- It respects `prefers-reduced-motion`: users who turn off motion see a still icon.
- Use animation sparingly: an empty state, a success message, a hero or feature card. Keep interface controls (toolbars, menus, buttons) on the static SVG.
- To play once or on hover instead of looping, open the icon on the website and use the Animated tab (Loop, Once, Hover).

### Lottie

For native apps (iOS, Android, Flutter, React Native) or After Effects, use the Lottie JSON of the same motion:

```
https://healing-icons.vercel.app/lottie/<style>/<name>.json
```

- 72 x 72 px, 60 fps, loops. Black: recolor it in the player (for example lottie-ios `ColorValueProvider`, lottie-android `KeyPath` + `LottieProperty.COLOR`) or pick a color on the website before downloading.
- On the web, prefer the animated SVG above: it needs no player library.

## 6. npm packages (React, Vue, Svelte)

When the project already uses one of these frameworks, install the package instead of pasting SVG:

```bash
npm i @healing-icons/react    # React 18+
npm i @healing-icons/vue      # Vue 3.3+
npm i @healing-icons/svelte   # Svelte 5
```

- Every icon is a component named in PascalCase plus `Icon`: `arrow-right` is `ArrowRightIcon`. Outline is the default import; other styles have their own path: `/outline-duo`, `/fill`, `/fill-duo`.
- Props: `size` (default 24), `color` (default `currentColor`), `secondaryColor` (Duo layer; `secondary-color` in Vue), `strokeWidth`, `title` (without it the icon is `aria-hidden`), `animate`.
- `animate` plays the same motion as the animated SVG: `"hover"`, `"click"`, `"mount"` (once when shown), `"loop"` or `"none"` (default). The same rules apply: use it sparingly, and reduced motion shows a still icon.
- Only the icons you import end up in the bundle.

```jsx
import { BellIcon } from "@healing-icons/react";
import { HeartIcon } from "@healing-icons/react/fill-duo";

<BellIcon size={20} animate="hover" title="Notifications" />
<HeartIcon color="#059669" secondaryColor="#34D399" />
```

Full guide: https://healing-icons.vercel.app/docs/#packages

## 7. Full color sets: 2.5D and 3D

Use these for illustration, not for interface controls: feature cards, empty states, onboarding, category tiles, slides, posts. Keep the 2D set for buttons, menus and toolbars.

| Set | Format | Best at | Catalog | File |
|---|---|---|---|---|
| 2.5D | SVG with gradients | 32 px and up | `https://healing-icons.vercel.app/icons-2-5d.json` | `https://healing-icons.vercel.app/svg-2-5d/<name>.svg` |
| 3D | WebP, 1024 px, transparent | 48 px and up | `https://healing-icons.vercel.app/icons-3d.json` | `https://healing-icons.vercel.app/img-3d/<style>/<name>.webp` |

- Both sets use the categories of the 2D set, plus `more` for subjects the 2D set does not cover. Not every 2D icon has a 2.5D or 3D version yet, and some names differ. Search the catalog of the set you use (`icons[].name`, `icons[].tags`, `icons[].category`), the same way as in section 1.
- 3D styles: `clay` (soft, pastel, friendly) and `armor` (painted metal, mechanical). Both draw most objects as small characters with a face. Pick one style per page.
- 3D thumbnails at 256 px: `https://healing-icons.vercel.app/img-3d/<style>/256/<name>.webp`. Use them up to about 128 px on screen, and the 1024 px file above that.
- The colors are part of the drawing: `currentColor` and CSS `color` have no effect. Do not recolor or put a shadow filter over them.
- Use `<img>` for both sets. If you inline a 2.5D SVG, keep its `<defs>`: gradient ids start with the icon name, so different icons do not clash.
- Do not mix 2.5D and 3D in the same group, and do not use either inside a line of text.
- 3D icons with `"front": true` in the catalog also have a straight-on view at `https://healing-icons.vercel.app/img-3d/<style>/front/<name>.webp`. Prefer it in lists, table cells and next to a heading; use the angled file when the icon stands alone.
- To save a 3D icon at another angle, rotate it at `https://healing-icons.vercel.app/3d/<name>/` and download the PNG.
- These sets are not in the npm packages. Download the files into the project for production use.

```html
<img src="https://healing-icons.vercel.app/svg-2-5d/rocket.svg" width="48" height="48" alt="" />
<img src="https://healing-icons.vercel.app/img-3d/clay/rocket.webp" width="96" height="96" alt="" />
```

## 8. Credit

MIT license: free for personal and commercial use. A link back to https://healing-icons.vercel.app is appreciated but not required.
