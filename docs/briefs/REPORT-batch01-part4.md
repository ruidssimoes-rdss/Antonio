# Report: Batch 01, Part 4 (app chrome and utility, 14 pieces)

Branch `batch-01`, continuing from Part 3. One commit at the end. Nothing merged, pushed or deployed; no remotes touched. No package added. globals.css untouched: every piece uses the status tokens from Part 2.

## What was built
Each piece has a file in src/components/ui/ (Separator with label is a new option on the existing separator.tsx), a demo, and an entry in pieces.tsx with a code sample that matches the demo. All are in A to Z order in the Library list, the sidebar and Cmd K (99 pieces now).

| Piece | Group | Source | What the demo shows |
|---|---|---|---|
| Action Bar | Actions | composed: Button, Separator, Dropdown Menu, on the menu paper | picked rows show the bar with "2 selected", Move to review, Export and a More menu (Duplicate, Delete); close or Escape clears the selection and focus goes back to the list |
| Banner | Feedback | composed: Button | info with an action, warning with an action and dismiss (and a button to bring it back), text only; the tone colours the icon only |
| Confirm Popover | Actions | Popover | delete from a token row (the row goes, with a Restore link), delete from a text button; focus lands on Cancel |
| Copy Button | Actions | Button with icon swap | icon only (ghost, outline), with text (Copy link turns to Copied), Snippet with a short and a cut long command |
| Error State | Feedback | Empty (same layout) | panel failure with Try again (spinner for a moment), full page 503 with two actions, 404 not found with a neutral icon |
| Filter Bar | Actions | composed: Badge chips, Popover, Button | two active chips with remove, Add filter with Status, Group and Owner choices, Clear all, a live count line; an empty bar |
| Link | Navigation | styled anchor (useRender, so Next's Link can be passed in) | inline in text, standalone with an arrow, external inline and standalone |
| Meter | Feedback | Base UI Meter | storage used, a quota with label and value, thresholds turning warning (78 of 100) and destructive (9.2 of 10 GB), a percentage |
| Page Header | Layout | composed: Breadcrumb, Button, Dropdown Menu | with and without breadcrumb, primary and secondary actions (one destructive), title only; at phone width the secondary actions fold into a More menu |
| Separator with label | Layout | Separator variant | centred "or", start aligned day labels, vertical unchanged |
| Split View | Layout | Resizable, as it is now, plus Scroll Progress | list and detail with Meter picked, and a second one with nothing picked showing an Empty |
| Status Dot | Feedback | composed | four tones and neutral with labels, dots alone with aria-labels, in a list; no pulse |
| Stepper | Navigation | composed (ol) | horizontal done, current, upcoming; horizontal with an error step; vertical with descriptions and all four states |
| Toolbar | Actions | Base UI Toolbar with António Button, Toggle Group and Dropdown Menu | a text style menu, Bold, Italic, Underline (several on), alignment (one on, with the moving highlight), link and code; a second bar with a disabled item |

## Changed outside the new pieces
- **Separator** takes `label` and `align` ("center" or "start"). With a label it draws the line on both sides (or after a start label) and the label names the separator for screen readers. Without a label, and when vertical, it renders exactly as before.

## Calls I made (overrule any)
- **Groups.** The brief limits Part 4 to Layout, Navigation, Feedback or Actions, so Confirm Popover is in Actions, not Overlays where Alert Dialog and Popover live. One line to move it.
- **Page Header folds by its own width, not the window's**: under 448px (a size container), so the preview's phone toggle shows it. The primary action stays on screen; only secondary actions fold into a More menu, in the same order. Secondary actions are outline buttons (destructive ones use the destructive button) placed before the primary, as in Card footers.
- **Page Header title is text-xl (20px) at weight 500.** António has no page title size of its own yet. Error State's page form uses the same size.
- **Filter Bar chips** are secondary Badges at 24px tall with "Field: value" (field muted, value at 500) and a round remove button. Add filter is a small outline button with a dashed edge. Choices in the Popover are pressed or unpressed rows on the menu fills (popover accent on hover, popover selected when on), grouped under small headings. Removing a chip or Clear all moves focus to Add filter.
- **Action Bar look:** the menu paper (popover fill, paper edge, paper shadow, 12px corners), centred 12px above the container's bottom. It fades in over 150ms with a 4px rise on the drum curve and fades out over 100ms; reduced motion keeps only the fade. Its role is toolbar, the count is a polite live region, and Escape anywhere in it clears the selection.
- **Split View:** list 35 percent wide by default (never under 176px), detail at least 240px. List rows are buttons with aria-current and the selected fill, not a listbox, so Tab moves through them. Both panes scroll with ticks. The outer box is a 12px card corner with a 1px edge.
- **Banner look:** a muted strip with a 1px edge and 6px corners, one line of text, the action as a small outline button, dismiss as a ghost icon button. Role status. It has no full bleed form; a page can pass `rounded-none` and drop the edge if it should run edge to edge.
- **Banner and Error State icons:** info uses InfoIcon in the info tone, warning TriangleAlertIcon in the warning tone. Error State's failure icon sits on a light destructive tint (like the destructive Badge); not found is neutral.
- **Confirm Popover** is 256px wide, title at 500, description muted, Cancel outline and the confirm button destructive, both small. Clicking outside or Escape cancels.
- **Copy Button** shows the tick for 1.5 seconds, fading in over 150ms (motion safe). If the clipboard refuses, nothing changes (no error message). Snippet is 32px tall on the muted fill with a muted `$` and mono 12px text that cuts with an ellipsis.
- **Description List's own copy button (Part 3) is left as it is.** It could switch to Copy Button later; I did not touch Part 3's piece.
- **Link:** inline links have a quiet underline in the control edge grey that turns to the text colour on hover over 150ms; standalone links have no underline until hover and end in a right arrow. External links add a small up right arrow and "(opens in a new tab)" for screen readers. No colour change for visited.
- **Meter** uses Progress's 4px track. The fill is primary until `warning`, then the warning tone, then destructive from `danger`; label and value stay neutral. Threshold values are in the meter's own units (7.5 of 10 GB, not a percent).
- **Status Dot** is 8px, like Timeline's dot. A dot without a label is role img and needs an aria-label. Timeline still uses its own TimelineDot; it can switch to Status Dot later.
- **Stepper marks** are 24px circles: done is filled primary with a tick, current has a 1px text colour ring and its number at 500, upcoming a control edge ring and a muted number, error a light destructive tint with "!" and a destructive title. The line after a done step is in the text colour, the rest in the border colour. Steps number themselves; each mark tells screen readers its state, and the current step has aria-current="step".
- **Toolbar** has a 1px edge, 6px corners and 4px padding, on the background. Icon buttons in the Toggle Groups keep Toggle's size (28 tall, a little wider than square), as the Toggle Group page does.
- **Error State page form** is at least 320px tall with more padding and a 40px icon box. The demo's Try again spins for 1.2 seconds and then the panel stays failed, so it can be tried again.

## Checks
- `npx tsc --noEmit` clean. `npm run build` clean, from a deleted .next. eslint clean on every file changed.
- 15 pages (14 new and Separator): 200 in Day and Night, no console or page errors (60 loads, screenshots/batch01/part4/shoot.py).
- Keyboard pass (screenshots/batch01/part4/keys.py, results in keys.json), all passing:
  - **Page Header:** Tab runs breadcrumb, Duplicate, Export, Tag release, then into the next header.
  - **Filter Bar:** Enter on a chip's remove takes it off and focus lands on Add filter; Enter opens the choices, Tab reaches the first, Enter adds a chip; Escape closes and returns focus to Add filter; Tab to Clear all, Enter clears and focus goes to Add filter.
  - **Action Bar:** Space on a row shows the bar ("3 selected"); Tab reaches its buttons; Enter opens More, Escape returns focus to it; a second Escape clears the selection, hides the bar and puts focus on the first row's box.
  - **Split View:** Tab moves between rows, Enter picks one; aria-current and the detail follow.
  - **Banner:** Tab reaches the action and Dismiss; Enter dismisses and focus moves to "Show the banner again"; Enter there brings it back with focus on its action. (The first pass caught focus falling to the page on dismiss; fixed.)
  - **Confirm Popover:** Enter on the trash button opens it with focus on Cancel; Enter cancels and focus returns to the trash button; open again, Tab to Delete, Enter removes the row.
  - **Toolbar:** one Tab stop (Body); ArrowRight runs Bold, Italic, Underline, Align left, centre, right, Add link, Code and wraps to Body; Space presses Italic; Enter on Body opens its menu; Tab leaves the bar.
  - **Link:** Tab reaches every link; external ones have target _blank and rel noopener noreferrer.
  - **Copy Button:** Enter copies `--control-edge` and the live region says so; Copy link reads Copied, and Copy link again after 1.5 seconds; Snippet copies its command.
  - **Error State:** Try again shows the spinner and "Trying again", then returns.
- Night: every colour is a token; nothing new is lighter than the ceiling (text and Primary are #e2e2e1).
- Screenshots (gitignored), in screenshots/batch01/part4/: each page at 1920 by 1080 in Day and Night (`<slug>-day.png`, `-night.png`), each stage alone (`<slug>-stage-*.png`), Page Header at phone width with More open (`page-header-phone-*.png`), and the scripts.
- **Review images: `part4-sheet-day.png` and `part4-sheet-night.png`**, three tiles per row, cropped to the stage. Confirm Popover and Filter Bar are shown open; Copy Button shows Copy link in its Copied state; Page Header appears twice (desktop and phone).

## Skipped or uncertain
- **Toolbar has no Home and End.** Base UI's Toolbar does not turn them on and offers no option for it; they are optional in the ARIA toolbar pattern. Arrows wrap at the ends instead.
- **Page Header's More menu** holds only the secondary actions given as data (label, icon, onClick). Custom controls in the action slot (a Select, say) do not fold.
- Filter Bar has no typed filters (dates, numbers); choices are fixed lists, which is what the brief asked.
- The Part 2 server is still running on port 3210 with an old build; I left it alone. Checks ran on port 3212 (`next start`), which is still running.

## Icon swaps
IconMCP was not reachable again: the tool permission was not granted in this headless session. Following rule 4, I used icons already in icons.tsx. No icon was added.

| Piece or need | Wanted | Used instead (already vendored) |
|---|---|---|
| Action Bar (Library icon) | bulk select bar | CheckboxGroupIcon (shared with Questionnaire) |
| Banner | banner | InfoIcon |
| Confirm Popover | confirm | TrashIcon |
| Copy Button | copy | CopyIcon (a fit) |
| Error State | error page | TriangleAlertIcon |
| Filter Bar | filter | FilterLinesIcon (a fit) |
| Link | link | ArrowUpRightIcon |
| Meter | gauge | QuotaBarIcon (shared with Progress) |
| Page Header | page header | LayoutHeaderIcon (shared with Navigation Menu) |
| Separator with label | labelled rule | MinusIcon |
| Split View | split panes | PanelLeftIcon |
| Status Dot | status dot | CircleIcon |
| Stepper | steps | CircleCheckIcon |
| Toolbar | toolbar | UnderlineIcon |
| Export action in demos | download | ArrowDownIcon |
| Not found in Error State | page not found | FileSearchIcon (a fit) |

If IconMCP is allowed later, these Library icons and a download icon are worth vendoring.
