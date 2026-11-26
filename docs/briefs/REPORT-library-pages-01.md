# Report: library pages 01

Commit: `1d86079` on branch `library-pages` (feat: library pages for every installed shadcn piece). Not pushed, merged or tagged.

## Verification
- `npm run build`: passes, 70 static pages, every /library/<slug> generated.
- `npx tsc --noEmit`: passes, after the build.
- Server restarted on 3210 with `next start`. All 63 /library/<slug> pages and /library return 200, and each page's title holds the piece name. Server log has no errors. Left running.
- No em or en dashes, no lorem ipsum, no outside image URLs in src/app/library.

## Pages (63)
Accordion, Alert, Alert Dialog, Aspect Ratio, Attachment, Avatar, Badge, Breadcrumb, Bubble, Button, Button Group, Calendar, Card, Carousel, Chart, Checkbox, Code Block, Collapsible, Combobox, Command, Context Menu, Dialog, Drawer, Empty, Field, Hover Card, Input, Input Group, Input OTP, Item, Kbd, Label, Marker, Menu, Menubar, Message, Message Scroller, Native Select, Navigation Menu, Pagination, Popover, Progress, Questionnaire, Radio Group, Resizable, Scroll Area, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group, Tooltip, Trace, Nav item (last).

direction.tsx: a provider, no page.

## Thin or uncertain demos
Every piece had a `<slug>-example` in the shadcn registry. None of the demos has been looked at in a browser yet: the checks were build, types and HTTP only.
- Chart: stock chart colours are greys. chart-1 is very light, so the bars may look faint in Day.
- Trace: the "running" line does not shimmer. The stock piece expects a `shimmer` class that the theme does not define. Built by hand, because the example needs the AI SDK.
- Message Scroller: a fixed chat of 8 turns, not shadcn's live AI chat. The jump to end button shows only if the turns overflow the h-80 box.
- Sidebar: kept inside a 480 tall box. Below the tablet breakpoint the stock sidebar turns into a slide over, so the box shows only the main area. Cmd+B toggles it anywhere on that page.
- Calendar: renders in the browser only, because react-day-picker reads today's date and the build refused to prerender it. The build HTML has an empty 300 tall box in its place.
- Toast: Toaster is mounted inside the demo. A second Toaster elsewhere on a page would show every toast twice.
- Avatar, Aspect Ratio, Scroll Area, Attachment: no photos. Initials and grey boxes instead, to avoid outside images.
- Trimmed against shadcn's example: Menubar (one bar instead of about 12 variants), Calendar (no picker in a popover), Attachment (no image variant), Bubble (no expanding message), Questionnaire (no card and dialog versions), Resizable (no live percentages).
- Sample data includes two made up tokens in Separator (`neutral/control #EBEBEB`, `neutral/border #D4D4D4`) and the Night value `#353535` reused from the Dialog demo.

## Changes outside the plan
- Accordion, Navigation Menu and Input OTP demos are marked "use client". Their ui files load client only code without a "use client" line, so the build failed. The fix is in the demo files, as the brief's pitfall table says. The ui files are untouched.
- Icons are mixed: the 12 moved demos still import from `@/components/icons` (moved unchanged, as the brief says). The new demos use lucide-react.

## Skipped
- `nohup ... > /tmp/antonio-start.log &` was blocked, because the log path is outside the project. The server runs as a background task with the same `next start -H localhost -p 3210` command instead.
- A curl loop script was blocked. Used a single multi URL curl instead.
