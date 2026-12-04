# Waveform scroll: the rules (draft, 4 Dec 2026)

- At rest it is invisible: ticks lie flat in the edge. Scroll speed swells a bell around the reader's place, with a ripple; it settles flat when scrolling stops. One grey, no accent.
- Outside the frame for bordered things on an open canvas (App Shell's sidebar beside the panel, Data Table, standalone Cards): the wave sits on the frame's outer face, growing away from it, up to 6 wide (9 on a hard flick). It needs about 10 clear outside the border; where that room is not sure (full bleed on a phone, flush in a Dialog or Sheet), use inside.
- Inside the frame for floating or flush things (menus, Select, Combobox, Search results, Dialog, Sheet): the wave sits on the frame's inner edge, 4 wide at most energy, 5 at the very most, and the frame keeps 12 clear on that side while it overflows, so the wave never touches a check, a shortcut or a figure.
- End ticks follow the frame's corner, read from the theme's radius.
- Tables that scroll both ways: a second wave on the bottom edge (outside, growing down). The scroll container hides the browser's own scrollbar. A swipe moves only the wave of the axis it moves most.
- At rest, where content carries on past an edge, that edge fades (Scroll Progress's edge fade), so it still reads as scrollable.
- Never on the window: the page's own scroll stays the system's scrollbar.
- Section rows in App Shell's tree stay put; only the open section's pages scroll.
