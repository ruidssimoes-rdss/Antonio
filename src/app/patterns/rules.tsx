"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";

import { NavItem, NavList } from "@/components/ui/nav-item";

import { Inline } from "./inline";

type Rule = { number: number; title: string; rule: string; check: string };
type UsedIn = Record<number, { href: string; name: string }[]>;

const fromHash = (hash: string) => Number(/^#rule-(\d+)$/.exec(hash)?.[1] ?? 0);

// The rules as a list and a reader: the 13 titles on the left in the sidebar
// row look, the one picked on the right, its rule in a framed box and its
// check under it on the sidebar hover fill, then the patterns that follow it. A link to #rule-n (a change's
// rule chip) picks that rule and brings the list into view.
function RulesReader({ rules, usedIn }: { rules: Rule[]; usedIn: UsedIn }) {
  const [current, setCurrent] = useState(rules[0].number);

  useEffect(() => {
    function pick() {
      const number = fromHash(window.location.hash);
      if (rules.some((rule) => rule.number === number)) setCurrent(number);
    }
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [rules]);

  const rule = rules.find((each) => each.number === current) ?? rules[0];
  const reader = (
    <>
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
    <div className="flex flex-col md:flex-row md:items-start md:gap-12">
      <NavList
        hover="sidebar"
        aria-label="Rules"
        className="w-full md:w-66 md:shrink-0"
      >
        {rules.map(({ number, title }) => (
          <Fragment key={number}>
            <NavItem
              id={`rule-${number}`}
              look="plain"
              render={<button type="button" />}
              aria-current={number === current ? "true" : undefined}
              onClick={() => setCurrent(number)}
              className="scroll-mt-16 aria-[current=true]:bg-sidebar-hover aria-[current=true]:text-foreground"
            >
              {title}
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
        className="hidden w-72 shrink-0 flex-col gap-3 md:sticky md:top-4 md:flex"
      >
        {reader}
      </div>
    </div>
  );
}

export { RulesReader };
