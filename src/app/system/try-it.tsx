"use client"

import Link from "next/link"

import { SpannerIcon } from "@/components/site-icons"

import { iconButton } from "./example"
import { Tip } from "./tip"

// Takes a piece or a combination from its page to Tinker, beside what is
// already there.
function TryIt({ use }: { use: string }) {
  return (
    <Tip label="Open in Tinker">
      <Link href={`/tinker?add=${use}`} aria-label="Open in Tinker" className={iconButton}>
        <SpannerIcon />
      </Link>
    </Tip>
  )
}

export { TryIt }
