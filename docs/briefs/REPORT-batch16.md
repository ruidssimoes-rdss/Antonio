# Report: Batch 16

Branch batch-16 (off batch-15), worktree /Volumes/Rui-Storage/Projects/Antonio-w16, 29 Nov 2026. One commit per fix on top of the brief commit, then the marks and changelog, the regenerated registry items, and this report. Production build on port 3270, left running for Rui. Nothing pushed, merged or sent to a remote; the main folder (except its screenshots/batch16), other worktrees and ports 3210 to 3260 untouched. No new dependencies in the project.

## Checks at the end
- `npm run check:merge -- 3270` (after a clean build): lint (ESLint and the rules check, 296 files) clean, type check clean, build clean (registry and API snapshot), blocks visual check: 44 shots match their baselines.
- API snapshot: unchanged. No prop added, renamed or removed.
- Final sweep, every route (265, the route scan's list plus /llms.txt) at 1440 and 390, Day and Night, 1060 page loads per engine, all 200, no console errors, nothing wider than the window in any of the three. Chromium and WebKit: 0 problems of any kind. Firefox: 59 loads list cancelled `?_rsc=` prefetches (Next's router cancelling its own prefetch while the sweep moves on 0.9s after load on a busy machine); the same pages loaded at an easy pace show 0 in Firefox, Chromium and WebKit. Logs: log-final-*.txt.
- Interaction walk (Part 2) after the fixes, Day and Night at 1440 plus reduced motion, in all three engines (and Chromium on Linux): no errors, every step reached its end state, the numbers as before the fixes (log-interact-after-*.txt).

## How it ran, and one thing that did not go to plan
- **WebKit**: Playwright's WebKit 27.2 (the engine of the next Safari) on this Mac.
- **Firefox cannot start on this Mac.** Playwright's Firefox 159 stops at launch with "Could not find profile folder", with any profile, with Firefox's own sandbox off, and outside my session's sandbox; the older Firefox 146 already in the cache crashes in its graphics setup. It is the Mac (macOS 27.3), not the site. So Firefox ran in Playwright's own Linux image (Firefox 159.0, mcr.microsoft.com/playwright:v1.65.1-noble) under colima, which was installed but stopped; I started it. To keep the comparison fair, its screenshots are compared with Chromium on Linux in the same container (Chromium 159 both places). Same Gecko engine as Firefox on a Mac; what it cannot show is how Firefox on a Mac draws fonts.
- **Chromium**: Playwright's Chromium 159 on the Mac (beside WebKit) and on Linux (beside Firefox).
- Scripts, logs, every screenshot and the sheets are in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch16: sweep.mjs (Part 1), interact.mjs (Part 2), compare.mjs (pixel compare), frames.mjs, themeframe.mjs and themerace.mjs (probes), sheets.py. shots/before and shots/after hold the window shots per engine, width and theme; compare.json beside them lists every pair's difference.
- The machine was busy (several other Next servers running), so builds took 6 to 10 minutes and the port 3270 server went down once mid-run (when an old command shell around check:merge was stopped). Every run that hit the outage was run again; nothing below comes from it.

## Part 1. Sweep (before the fixes)

| | Chromium (Mac) | WebKit | Firefox |
|---|---|---|---|
| Routes not 200 | 0 | 0 | 0 |
| Console errors from the site | 0 | 0 | 0 |
| Overflow wider than the window | 10 (5 routes at 390, Day and Night) | the same 10 | the same 10 |
| Cancelled requests | Next's prefetches | Next's prefetches | Next's prefetches |

- **Overflow at 390, every engine**: the Carousel, Form, Navigation Menu, Rolling Counter and Toolbar previews ran past the window (Carousel to 648, Form 460, Toolbar 471, Rolling Counter 431, Navigation Menu 392). The same demos were cut off inside the workbench on the piece pages, which the overflow check cannot see. Not engine bugs, but plain bugs the sweep found: fixed (Fix 5).
- **WebKit's "Fetch API cannot load ... due to access control checks"**: only while the sweep left a page under load. It is how WebKit reports a prefetch cancelled by navigating away. On the same pages left alone for 5 seconds: 0. The sweep now steps through a blank page between routes and keeps each route's own record.
- **Cancelled prefetches** (Chromium `ERR_ABORTED`, WebKit `cancelled`, Firefox `NS_BINDING_ABORTED`, all on `?_rsc=` links and the /blocks preview frames): Next's router cancels its own prefetches when the page is left or a link's priority changes. Nothing shows and nothing breaks; each flagged page, loaded and left alone for 5 seconds then left, had 0 on the page itself.
- **One Firefox tab crash** at /library/search-input/preview (390, Night) in the first run, with two browsers sharing the container's 6 GB. Alone: 8 loads, 0 crashes. Firefox was then run alone and the sweep replaces a crashed tab, so a crash costs one route.

**Screenshots against Chromium** (pixels that differ, window shots):
- WebKit against Chromium on the Mac: median 0.12%, 90th percentile 0.37%, nothing over 3% except /favicon.ico (the browser's own image view). The largest real ones: Message Scroller at 390 (2.1%, a real bug, Fix 1), the Table preview at 390 (1.5%, Fix 2), and text sitting a pixel lower here and there, the Textarea's resize grip (each browser draws its own), Get started's code lines.
- Firefox against Chromium on Linux: median 0.77%, 90th percentile 2.08%, 32 shots over 3%. Almost all of it is text: Firefox sets Inter a hair narrower, so a line in a bubble, an accordion answer, a stepper label or a page title breaks one word earlier or later, and everything under it moves a line. Image Compare (14%) is the same: its label wraps in Chromium, not in Firefox, so the pictures sit 16px lower. Chart (6%) is the chart still drawing in at the moment of the shot (Chromium on Linux was slower). Taste list.

After the fixes: WebKit against Chromium median 0.12%, 90th percentile 0.37%, Message Scroller and the Table gone from the top of the list; Firefox against Chromium median 0.76%, 90th percentile 2.03%, 29 over 3% (was 32), all of them text wrapping or the chart drawing in (compare-before.txt, compare-after.txt).

## Part 2. Interactions (before the fixes)
Each in Chromium, WebKit and Firefox, Day and Night at 1440, measured every frame (opacity, scale, position) as well as shot:

| | WebKit | Firefox |
|---|---|---|
| Page transitions (forward slide, Back ghost, reduced motion fade) | same as Chromium | same |
| Select, Combobox, Date Picker, Popover, Tooltip, Hover Card open from 0.96 with the fade, close in 100; Menu's Genie | same, all inside the window | same |
| Dialog (from 0.95, 150), Sheet, Drawer | same | same |
| Toast pour and stack peel (three toasts at 814, 732, 650) | same | same |
| Textarea grows 64, 82, 160 and then scrolls | same | same |
| Slider drag (64 to 31) and keys (to 33); Switch click and Space; Slide to Confirm by pointer and by Enter and arrows; Hold to Confirm by pointer and by Space | same | same |
| Toolbar dock (grown button 33.6, inside the dock) | same | same |
| Search expands (28 to 320, Escape back to 28) | same | same |
| Header move between overview and piece page (wordmark 80 to 24) | same | same |
| Sidebar fold (256 to 48, icons on 24, Cmd B; reduced motion at once) | same | same |
| Animated Icon tab gesture plays once | same | same |
| Copy Button capture | same | same |
| Day and Night circle reveal | same | same; with reduced motion, **a bug** (Fix 4) |
| Cmd K opens, finds, goes | works; **an error** (Fix 3) | works |

Two notes on things that looked wrong and were not:
- Frozen frames of a page change in WebKit showed the old and new page on top of each other. That came from pausing the animation to shoot it (WebKit lays out the frozen snapshots differently). Real time video of the same change in WebKit and Chromium, frame by frame, is the same: old page out, short gap, new page in.
- Copy Button shows no "Copied" text in headless Chromium: the test browser refuses the clipboard. In WebKit it says "Copied to the clipboard".

## Part 3. Fixes
Sheets in screenshots/batch16, each before and after, WebKit and Firefox beside Chromium (Firefox beside Chromium on Linux).

**Safari (WebKit)**
1. **Message Scroller opened at the wrong point and jumped when scrolled up** (fix1-message-scroller.png). Its messages used `content-visibility: auto` with a 160px guess for each message not drawn yet. WebKit kept the guess (two messages 160 tall instead of 39 and 60), so the thread's height was wrong: scroll room 609 instead of 388 on the preview at 1440, the thread sat at another message at 390, the jump to end button vanished, and scrolling up jumped. Fixed in the piece: every message is drawn (content-visibility off on its items). I first tried keeping the skip only in browsers with scroll anchoring, but WebKit 27.2 reports scroll anchoring and still guesses, so that test does not work. After: WebKit lands exactly where Chromium does (557 of 579 at 390, 410 of 410 at 1440), no jumps. Firefox had the same wrong opening point before and is right now too. Marked Updated.
2. **Table demo at 390** (fix2-table-width.png). WebKit ignores a percentage max width on a table, so the demo table (w-xl max-w-full) stayed 576 wide in a 310 frame and scrolled sideways twice as far as needed (Chromium shrinks it to 397). The demo now says w-full max-w-xl: 397 at 390 and 576 at 1440 in every engine. Demo only; no block or piece uses that pair on a table.
3. **Cmd K logged "ResizeObserver loop completed with undelivered notifications"** in WebKit on 4 opens of 4 (Chromium 0) (fix3-cmdk-resize-loop.png). Scroll Progress's ticks set data-overflowing inside their size watcher; that adds padding for the ticks, which resizes what is watched in the same pass. The watcher now measures on the next frame (as the palette's own list height watcher already did). After: 0 of 4. Nothing changes on screen. In the Scroll Progress piece, so Message Scroller and Command get it. Marked Updated.

**Firefox**
4. **Day and Night with reduced motion faded every control** (fix4-theme-reduced-firefox.png). The theme library holds transitions off during a theme change and lets go 1ms later on a timer; when Firefox has not restyled by then, every control fades its colours (about 150 transitions at once) instead of swapping at once. Under load, 3 of 30 swaps did (Chromium and WebKit 0). The toggle's at once path (reduced motion, and any browser without view transitions) now swaps the theme under its own hold and reads the layout before letting go. After: 0 of 70 under the same load. In src/components/theme-toggle.tsx (the site's toggle, not a piece).

**Every engine**
5. **Five demos ran past the window at 390** (fix5-overflow-*.png): the carousels and the form shrink to the window (max-w-full), the Rolling Counter's rows, the Navigation Menu's bar and the formatting Toolbar wrap. Demos only; no piece changed, 1440 unchanged.

No fix is in a block. Pieces changed: Message Scroller and Scroll Progress, both marked Updated (Message Scroller's Batch 11 entry cleared).

## Taste list for Rui (listed, not changed)
1. **Firefox sets Inter a hair narrower**, so some lines break a word earlier or later than in Chromium (bubbles, accordion answers, stepper labels, page titles, Image Compare's label). Nothing cut off.
2. **WebKit text sits a pixel lower** in places, and its anti-aliasing is a little lighter. Font rendering.
3. **Textarea's resize grip** is drawn by each browser, so it differs.
4. **Combobox with no width set** takes each browser's default field width: 192 in Chromium, 220 in Firefox, 234 in WebKit (its list follows). Giving the field a set width would make it the same everywhere; your call on the width.
5. **Toolbar demo at 390** now wraps to two lines, and a separator is left at the end of the first line. The other choice is to keep it on one line and let it scroll sideways in its row.
6. **Carousel demo at 390, "Several at once"**: the two cards now fit, so their text runs to three lines.
7. **Message Scroller draws every message** now. For very long threads (hundreds of messages) that costs some speed the skip used to save; the site's threads are short.

## Not fixable in the browser's engine, and why
- **Firefox on this Mac**: it will not start (above), so Firefox was tested on Linux. Mac font drawing in Firefox is untested.
- **Cancelled prefetches** in all three engines come from Next's router cancelling its own prefetches; they are not errors and show nothing. WebKit words a cancelled fetch as "access control checks" when a page is left mid-load; that is WebKit's message, from Next's code, and only while leaving.

## Also noticed, outside this brief
- Charts draw their bars and lines in on page load (the chart library's own entrance). CLAUDE.md says nothing moves on page load; same in every engine, so not changed here.
- Message Scroller at 390 on its piece page stops 22px above the end in every engine (Chromium before and after, WebKit and Firefox after). It may be the piece keeping the last message's top in view; worth a look.

## Commits
- b4f834d chore: Batch 16 registry items for Message Scroller and Scroll Progress
- b8be0b2 chore: Batch 16 marks and changelog
- 596996c fix: Batch 16, five demos fit the window at 390
- 051d5f0 fix: Batch 16, Table demo keeps its width in Safari at 390
- 0d0b381 fix: Batch 16, Message Scroller draws every message (Safari opened threads at the wrong height)
- 381b443 fix: Batch 16, Scroll Progress measures size changes on the next frame (Safari resize loop on Cmd K)
- 1d22d63 fix: Batch 16, Day and Night swaps at once with reduced motion in Firefox
- (this report)
