"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";

import { NavItem, NavList } from "@/components/ui/nav-item";

import { Inline } from "./inline";
import { legacyNumbers, ruleAnchor } from "./patterns";

type Rule = { number: number; title: string; rule: string; check: string };
type UsedIn = Record<number, { href: string; name: string }[]>;

// The rule a hash names: its anchor (#columns-fit-the-panel), or an old
// #rule-<n> link from before the rules were renumbered.
function fromHash(rules: Rule[], hash: string) {
  const legacy = /^#rule-(\d+)$/.exec(hash)?.[1];
  if (legacy) return { number: legacyNumbers[Number(legacy)] ?? 0, legacy: true };
  return { number: rules.find((rule) => `#${ruleAnchor(rule)}` === hash)?.number ?? 0, legacy: false };
}

// The rules as a list and a reader: the titles on the left in the sidebar
// row look, the one picked on the right, its rule in a framed box and its
// check under it on the sidebar hover fill, then the patterns that follow it. A link to a rule's anchor
// (#columns-fit-the-panel) picks that rule and brings the list into view;
// an old #rule-n link picks the rule it meant and takes its anchor.
function RulesReader({ rules, usedIn }: { rules: Rule[]; usedIn: UsedIn }) {
  const [current, setCurrent] = useState(rules[0].number);

  useEffect(() => {
    function pick() {
      const { number, legacy } = fromHash(rules, window.location.hash);
      const rule = rules.find((each) => each.number === number);
      if (!rule) return;
      setCurrent(number);
      if (legacy) {
        window.history.replaceState(null, "", `#${ruleAnchor(rule)}`);
        document.getElementById(ruleAnchor(rule))?.scrollIntoView({ block: "start" });
      }
    }
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [rules]);

  const rule = rules.find((each) => each.number === current) ?? rules[0];
  const reader = (
    <>
      <p className="px-3 text-xs leading-4 text-muted-foreground tabular-nums">Rule {rule.number}</p>
      <p className="rounded-md border border-border p-3 text-sm leading-4 text-muted-foreground">
        <Inline text={rule.rule} />
      </p>
      <p className="rounded-xs bg-sidebar-hover p-3 text-xs leading-4 text-secondary-foreground">
        Check: {rule.check}
      </p>
      {(usedIn[rule.number] ?? []).length > 0 && (
        <p className="px-3 text-xs leading-4 text-muted-foreground">
          In{" "}
          {usedIn[rule.number].map((pattern, index, all) => (
            <Fragment key={pattern.href}>
              {index > 0 && (index === all.length - 1 ? " and " : ", ")}
              <Link href={pattern.href} className="rounded-xs text-foreground underline-offset-4 hover:underline">
                {pattern.name}
              </Link>
            </Fragment>
          ))}
        </p>
      )}
    </>
  );

  return (
    <div className="flex flex-col md:flex-row md:items-start md:gap-8">
      <NavList
        hover="sidebar"
        aria-label="Rules"
        className="w-full md:w-74 md:shrink-0"
      >
        {rules.map(({ number, title }) => (
          <Fragment key={number}>
            <NavItem
              id={ruleAnchor({ title })}
              look="plain"
              render={<button type="button" />}
              aria-current={number === current ? "true" : undefined}
              onClick={() => {
                setCurrent(number);
                // The address names the rule, so it can be linked to.
                window.history.replaceState(window.history.state, "", `#${ruleAnchor({ title })}`);
              }}
              className="scroll-mt-16 gap-1.5 aria-[current=true]:bg-sidebar-hover aria-[current=true]:text-foreground"
            >
              {/* Its number, as the patterns and prompts cite it. */}
              <span className="w-4 shrink-0 text-muted-foreground tabular-nums">{number}</span>{" "}
              <span className="min-w-0 truncate">{title}</span>
            </NavItem>
            {/* On a phone the picked rule opens under its row. */}
            {number === current && (
              <div className="flex flex-col gap-3 py-2 md:hidden">{reader}</div>
            )}
          </Fragment>
        ))}
      </NavList>
      <div
        aria-live="polite"
        className="hidden w-68 shrink-0 flex-col gap-3 md:sticky md:top-4 md:flex"
      >
        {reader}
      </div>
    </div>
  );
}

export { RulesReader };
