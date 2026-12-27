"use client"

import { lazy, Suspense, type ComponentType } from "react"

// Miniatures for the pieces at work and the showpieces: the first example of
// each page, without its name, in a set width and at rest. They are fetched
// when a tile first comes near, since most of them draw pictures.

const work = () => import("./demos/at-work")
const show = () => import("./demos/showpieces")

const demos: Record<string, [ComponentType, string]> = {
  "activity-strip": [lazy(() => work().then((all) => ({ default: all.ActivityStripDemo }))), "w-100"],
  "call-card": [lazy(() => work().then((all) => ({ default: all.CallCardDemo }))), "w-84"],
  "discount-code": [lazy(() => work().then((all) => ({ default: all.DiscountCodeDemo }))), "w-80"],
  "drop-note": [lazy(() => work().then((all) => ({ default: all.DropNoteDemo }))), "w-80"],
  "job-tree": [lazy(() => work().then((all) => ({ default: all.JobTreeDemo }))), "w-112"],
  "opening-bar": [lazy(() => work().then((all) => ({ default: all.OpeningBarDemo }))), "w-100"],
  "page-lines": [lazy(() => work().then((all) => ({ default: all.PageLinesDemo }))), "w-140"],
  "picture-questions": [lazy(() => work().then((all) => ({ default: all.PictureQuestionsDemo }))), "w-140"],
  "price-builder": [lazy(() => work().then((all) => ({ default: all.PriceBuilderDemo }))), "w-100"],
  "quick-question": [lazy(() => work().then((all) => ({ default: all.QuickQuestionDemo }))), "w-100"],
  "setup-view": [lazy(() => work().then((all) => ({ default: all.SetupViewDemo }))), "w-180"],
  "site-fill": [lazy(() => work().then((all) => ({ default: all.SiteFillDemo }))), "w-92"],
  "slide-to-confirm": [lazy(() => work().then((all) => ({ default: all.SlideToConfirmDemo }))), "w-80"],
  "spending-limit": [lazy(() => work().then((all) => ({ default: all.SpendingLimitDemo }))), "w-88"],
  "bay-window": [lazy(() => show().then((all) => ({ default: all.BayWindowDemo }))), "w-120"],
  "book-shelf": [lazy(() => show().then((all) => ({ default: all.BookShelfDemo }))), "w-120"],
  "coast-walk": [lazy(() => show().then((all) => ({ default: all.CoastWalkDemo }))), "w-150"],
  "curved-wall": [lazy(() => show().then((all) => ({ default: all.CurvedWallDemo }))), "w-200"],
  "drawn-squares": [lazy(() => show().then((all) => ({ default: all.DrawnSquaresDemo }))), "w-120"],
  "dropped-prints": [lazy(() => show().then((all) => ({ default: all.DroppedPrintsDemo }))), "w-120"],
  "falling-pictures": [lazy(() => show().then((all) => ({ default: all.FallingPicturesDemo }))), "w-120"],
  "feature-shows": [lazy(() => show().then((all) => ({ default: all.FeatureShowsDemo }))), "w-200"],
  "five-suns": [lazy(() => show().then((all) => ({ default: all.FiveSunsDemo }))), "w-120"],
  "folder-stack": [lazy(() => show().then((all) => ({ default: all.FolderStackDemo }))), "w-150"],
  "hand-fan": [lazy(() => show().then((all) => ({ default: all.HandFanDemo }))), "w-90"],
  "hanging-cloth": [lazy(() => show().then((all) => ({ default: all.HangingClothDemo }))), "w-120"],
  "lamp-table": [lazy(() => show().then((all) => ({ default: all.LampTableDemo }))), "w-140"],
  "letter-name": [lazy(() => show().then((all) => ({ default: all.LetterNameDemo }))), "w-180"],
  "paper-swallow": [lazy(() => show().then((all) => ({ default: all.PaperSwallowDemo }))), "w-120"],
  "picture-ball": [lazy(() => show().then((all) => ({ default: all.PictureBallDemo }))), "w-120"],
  "picture-row": [lazy(() => show().then((all) => ({ default: all.PictureRowDemo }))), "w-140"],
  "radio-dial": [lazy(() => show().then((all) => ({ default: all.RadioDialDemo }))), "w-120"],
  "sand-words": [lazy(() => show().then((all) => ({ default: all.SandWordsDemo }))), "w-120"],
  "share-drip": [lazy(() => show().then((all) => ({ default: all.ShareDripDemo }))), "w-75"],
  "sky-hero": [lazy(() => show().then((all) => ({ default: all.SkyHeroDemo }))), "w-180"],
  "soaked-quotes": [lazy(() => show().then((all) => ({ default: all.SoakedQuotesDemo }))), "w-120"],
  "sticker-foot": [lazy(() => show().then((all) => ({ default: all.StickerFootDemo }))), "w-150"],
  "work-pile": [lazy(() => show().then((all) => ({ default: all.WorkPileDemo }))), "w-110"],
}

function Still({ slug }: { slug: string }) {
  const [Demo, width] = demos[slug]
  return (
    <div data-reduced-motion="" className={width}>
      <Suspense>
        <div className="[&>[data-slot=demo-row]:first-child>p]:hidden [&>[data-slot=demo-row]:not(:first-child)]:hidden [&>div:not([data-slot])>[data-slot=demo-row]:not(:first-child)]:hidden [&>div:not([data-slot])>[data-slot=demo-row]>p]:hidden">
          <Demo />
        </div>
      </Suspense>
    </div>
  )
}

const miniaturesShowpieces: Record<string, ComponentType<{ awake: boolean }>> = Object.fromEntries(Object.keys(demos).map((slug) => [slug, () => <Still slug={slug} />]))

export { miniaturesShowpieces }
