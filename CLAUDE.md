# António: rules
- Stock shadcn/ui, tweaked. Change the theme in globals.css first; edit a component only when the theme cannot do it.
- Add a shadcn component only when a screen needs it.
- Filling a gap: stock shadcn first, then Rui's decisions (theme, sizes, focus, marks, Card and Dialog grammar), then the closest existing piece. Ask Rui only for product calls (what goes where, copy) and looks with no precedent.
- Icons: iconmcp only, vendored in src/components/icons.tsx. No icon packages.
- Weights 400 and 500 only. No pure black. Light and dark, always.
- No em or en dashes in copy, comments or docs.
- Every change gets one dated line at the top of CHANGELOG.md.
- Never push, deploy or add a remote unless Rui says so in that message.
- Rui looks at every step before the next one.
