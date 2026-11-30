# Batch 24: blocks audit, missing blocks and component ideas (report only)

## Goal
Input for Rui's Figma pass on the blocks today, and a ranked list of what to build next. Rui's verdict on the 12 blocks: "the pieces are great, the assembly is not". Find out exactly what is off, measured, in plain words. **Report only: no code changes, no new pieces, no new blocks.**

## How this runs
One headless session on branch `batch-24`, made off `batch-21`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w24. Do not build or start a server: use the running production server of batch-21 at http://localhost:3320/ for every screenshot and every link. If :3320 does not answer, start one from this worktree with `nohup npx next start -p 3350 > /tmp/w24-server.log 2>&1 < /dev/null &!` after one production build, and use 3350 in the links. Commit only the report files, plain messages, no AI attribution lines. Never merge, push or touch remotes. Do not touch the main folder (except the screenshots copy below), other worktrees, or any other port. No em or en dashes. Plain words: Rui is not a developer.

## 0. Recon
Read CLAUDE.md, docs/blocks.md, docs/brand.md, the Batch 17 and 21 reports, and the Library inventory (src/app/library/pieces.tsx). List the 12 blocks: wave 1 (Sign in, Settings, Table with filters, Dashboard header, Empty states) and wave 2 (Site nav, Footer, Section header, FAQ, Feature grid, Steps, Pricing).

## Part 1. Blocks audit
For each of the 12 blocks: shots at 1440 and 390, Day and Night, into /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch24/blocks/. Then judge the assembly, measured in the browser, never by eye:
- Edges: how many different left edges inside the block (the Card problem: Rui's new Card has one left edge for everything).
- Rhythm: the gaps between groups. Are they one consistent step or a mix.
- Padding: equal on all sides of each surface or not.
- Hierarchy: is it clear what to read first, second, third. Too many sizes or weights.
- Surfaces: tinted bands, footer strips, nested borders, boxes in boxes.
- Density: too sparse or too packed against the north stars (Lexington Themes / Michael Andreuzza, sunday.is: calm, editorial, minimal).
- Consistency: the same thing done two ways across blocks (button sizes, title steps, card looks).
For each block: the 3 to 5 most important findings with the measurement, and for each one fix idea in one line. Known already: Sign in wants provider buttons (Google, Apple, company sign on).
End Part 1 with "Patterns": the problems that repeat across blocks, so one rule fixes many.

## Part 2. Missing blocks
Candidates for site and app blocks António does not have yet (for example: contact form, changelog list, team grid, testimonial, logo row, call to action band, invoice or order detail, activity feed, notifications list, onboarding checklist, file upload area, kanban column, calendar or booking slots, profile header, command bar results page, error pages). For each: what it is, the pieces it would use, which pieces are missing, effort S, M or L. Rank the top 6 with Claude's pick and one line of why. Rui thinks in operations tools (bookings, property, healthcare, offices): weight those.

## Part 3. Component ideas
Gaps in the 110 pieces, given the blocks above and typical operations apps. Do not repeat the after-1.0 list in claude/STATUS.md if it exists, or these ids: G4 to G7, H1, H3, H4, H14 to H17, H19, H21, Link Preview. For each idea: what it is, why António needs it, which block or page would use it first, effort S, M or L. Rank the top 6 with Claude's pick.

## Output
- docs/briefs/AUDIT-batch24-blocks.md (Part 1).
- docs/briefs/IDEAS-batch24.md (Parts 2 and 3), each idea with a letter so Rui can pick by letter.
- Copy both to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch24/ so they can be read without the worktree.
- Every link a full localhost link.

## Do NOT
- No code changes, no new pieces, no new blocks. No push, merge or remote. No icon packages.
