# António: rules
- Stock shadcn/ui, tweaked. Change the theme in globals.css first; edit a component only when the theme cannot do it.
- Every shadcn piece is installed. New pieces outside shadcn only when a screen needs them.
- Filling a gap: stock shadcn first, then Rui's tweaks once they are back, then the closest existing piece. Ask Rui only for product calls (what goes where, copy) and looks with no precedent.
- Since 26 Nov evening: pure stock shadcn (all 63 pieces, stock theme, Geist, lucide icons). Rui's look comes back later as deliberate tweaks; the old look is saved at git tag antonio-look-26nov.
- Tweaks done (26 Nov): 1 greys (warm antonio scale, noted in globals.css), 2 controls 28px (component sizes stepped down one notch), 3 corners (controls 6px, cards 12px, in theme), 4 Inter, 5 iconmcp icons, 6 focus E, 7 mark C, 8 Switch B (focus rules unlayered at the end of globals.css), 9 label inside fields (InputGroup + Label in a block-start addon; Select with label inside only when a screen needs it), 10 Card title pill, 11 type: text-sm 13px/16px, text-xs 12px/16px (theme). All tweaks are back.
- Weights 400 and 500 only. No pure black. Light and dark, always.
- Type: Inter for text, Geist Mono for code (code blocks, token names, the code panel).
- Hovers, one per surface: muted (--muted) on the page, the menu hover (--popover-accent) inside menus and select lists, and inside sidebars the darker nav hover (--sidebar-hover, from Fix 05's note 79). No muted at half strength, no accent as a hover. A filled control darkens its own fill (bg-tint-*), as Secondary does.
- Motion: fades, short transitions and one moving highlight per control, on the motion variables in globals.css (drum curve arriving, even curve resizing or leaving; 100, 150, 300, and 400 for the theme reveal only). Physical controls: the Slider (thumb spring, swaying value tag, rubber stretch), the Switch (squish) and the Genie (menus, popovers, selects and comboboxes pour out of their trigger on two springs) are the only springy pieces. Resizable learns the widths it is let go at. Spinners: six looks, Dots by default; reduced motion slows them to a 3s cycle instead of stopping them. Day and Night is a circle reveal from the toggle. Nothing moves on page load or resize, only on a change the user makes; the one exception is the landing drum, which rolls on load and runs 700 on the drum curve (the one named exception to the 100, 150, 300, 400 steps). Reduced motion turns all of it off: highlights jump, content only fades, the theme swaps at once. Pages slide in from the side they sit on in their section's list (300, drum curve); between sections and with reduced motion they only fade. Lists share one fluid hover: a single highlight glides to the row nearest the pointer; touch has none, reduced motion fades it in place.
- Night ceiling: no Night token is lighter than antonio 300 #e2e2e1, so text and Primary never glare.
- No em or en dashes in copy, comments or docs.
- Example content lives in one world: Maré, a Lisbon company whose app books surf lessons; António Ferreira is Head of Product. Never name outside libraries or brands in copy or examples. The exception is install instructions only (Get started, /llms.txt): they name what António sits on, since nobody can install it otherwise.
- Every change gets one dated line at the top of CHANGELOG.md.
- Never push, deploy or add a remote unless Rui says so in that message.
- Rui looks at every step before the next one.
- Icons: iconmcp only, vendored in src/components/icons.tsx. After any shadcn add, change its lucide imports to @/components/icons and add any missing icon from iconmcp; lucide-react is not installed.
- Blocks rules (Rui's four habits; docs/blocks.md says how each is checked). Why: blocks use pieces only through their props and the tokens, so an improved Button or Table flows into every block and shell on its own.
  1. Blocks import pieces and never paste their code in.
  2. No one-off styling inside blocks: if a block needs something new, it becomes a piece change.
  3. Piece APIs stay stable: add props, never rename or remove one (a removal needs Rui's word).
  4. Every block has a quick visual check, so a piece change that shifts a block shows up at once.
