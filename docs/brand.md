# Brand: an app's own accent over António

An app built on António may set exactly two tokens, each for Day and Night:

| Token | What it is | Default (António) |
|---|---|---|
| `--brand` | The app's accent | Primary's grey for Primary, the outline and the range; cobalt for today in calendars |
| `--brand-foreground` | Text and icons on the accent | Primary foreground |

Nothing else is themeable by an app: no greys, no status colours, no radii, sizes, type or motion.

## Why only these two

- Every app should still read as António: the same warm greys, the same 28px controls, the same corners, the same two weights and the same motion. The accent is what tells one product from another; the rest is what makes them siblings.
- Status colours (red, success, info, warning) mean the same thing in every app. An app that tints them breaks that meaning.
- The greys carry the Night ceiling and every contrast pair in the theme. Changing one grey can quietly break text on several surfaces at once.
- Two inputs are easy to check. The checks below cover every place the accent lands.

## Install

```sh
npx shadcn@latest add @antonio/antonio-brand
```

This writes `src/app/brand.css` (an app without a `src` folder moves it next to its `globals.css`). Import it in the root layout after `globals.css`, so it wins:

```tsx
import "./globals.css"
import "./brand.css"
```

Then uncomment `--brand` and `--brand-foreground` in both blocks and set them. Leave the lines below them as they are: they carry the brand to its places, and fall back to António's own values when the brand is not set.

## Where the brand goes

`--brand` takes the place of `--primary`, `--ring` (the keyboard focus outline), `--range` (the Slider's filled part), `--sidebar-primary`, `--sidebar-ring` and `--cobalt` (today in calendars, the New and Updated marks). `--brand-foreground` takes the place of `--primary-foreground` and `--sidebar-primary-foreground`.

So Button primary, Badge default, Context Meter, Meter and Progress fills, the Slider, checked Checkbox, Radio and Switch, the selected day and today in Calendar, and the focus outline all wear the brand.

## Checks an app must pass

1. `--brand-foreground` on `--brand`: at least 4.5:1, Day and Night (WCAG AA for 13px text).
2. `--brand` on the background (`#ffffff` Day, `#1f1f1e` Night) and on the app panel (`--sheet`: `#ffffff` Day, `#353535` Night): at least 4.5:1 on all four, since the brand colours text (today's date, outline badges) on the page and inside App Shell's panel.
3. Night ceiling: the Night `--brand` is no lighter than antonio 300 `#e2e2e1` (relative luminance 0.76 or less), so text and Primary never glare.
4. Both themes set. A Night block left commented keeps the Day brand in Night, which fails check 2.

Maré teal passes every check as it is, the Night panel included, so it did not change.

## Example: Maré teal

```css
:root,
.light {
  --brand: #0f766e;
  --brand-foreground: #ffffff;
}

.dark {
  --brand: #5fb8ac;
  --brand-foreground: #1f1f1e;
}
```

| Check | Day | Night |
|---|---|---|
| Foreground on brand | 5.5:1 | 7.0:1 |
| Brand on background | 5.5:1 | 7.0:1 |
| Brand on the Day panel (#ffffff) | 5.5:1 | |
| Brand on the Night panel (#353535) | | 5.2:1 |
| Night ceiling (luminance, at most 0.76) | | 0.40 |

## Name and logo

The App Shell takes them as props: `brand={{ name, detail, logo }}`, the logo an icon drawn on a Primary square, so it takes the brand colour from this file. The brand file itself holds colours only.
