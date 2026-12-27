"use client"

import * as React from "react"

import { Face } from "@/components/faces"
import { CopyIcon, LinkIcon, MailIcon, MessageIcon } from "@/components/icons"
import { Avatar } from "@/components/ui/avatar"
import { BayWindow } from "@/components/ui/bay-window"
import { BookShelf, type ShelfBook } from "@/components/ui/book-shelf"
import { Button } from "@/components/ui/button"
import { CoastWalk, Stamp, type CoastStop } from "@/components/ui/coast-walk"
import { CurvedWall } from "@/components/ui/curved-wall"
import { DrawnSquares } from "@/components/ui/drawn-squares"
import { DroppedPrints } from "@/components/ui/dropped-prints"
import { FallingPictures } from "@/components/ui/falling-pictures"
import { FeatureShow, FeatureShows, ShowFill, ShowLevel, ShowQueue } from "@/components/ui/feature-shows"
import { FiveSuns } from "@/components/ui/five-suns"
import { FolderStack, type StackFolder } from "@/components/ui/folder-stack"
import { HandFan } from "@/components/ui/hand-fan"
import { HangingCloth } from "@/components/ui/hanging-cloth"
import { LampTable } from "@/components/ui/lamp-table"
import { LetterName } from "@/components/ui/letter-name"
import { PaperSwallow } from "@/components/ui/paper-swallow"
import { PictureBall } from "@/components/ui/picture-ball"
import { PictureRow } from "@/components/ui/picture-row"
import { RadioDial } from "@/components/ui/radio-dial"
import { SandWords } from "@/components/ui/sand-words"
import { ShareDrip } from "@/components/ui/share-drip"
import { SkyHero, SkyWords } from "@/components/ui/sky-hero"
import { SoakedQuotes, type SoakedQuote } from "@/components/ui/soaked-quotes"
import { StickerFoot, type Sticker } from "@/components/ui/sticker-foot"
import { TurningRibbon } from "@/components/ui/turning-ribbon"
import { WorkPile, type WorkCard } from "@/components/ui/work-pile"

import { large, picture, pictures, some } from "./pictures-sample"
import { Row } from "./row"

function ShareDripDemo() {
  return (
    <Row label="Share a picture">
      <ShareDrip
        picture={{ src: large("lenticular"), name: "Blinds" }}
        ways={[
          { id: "link", label: "Copy the link", icon: <LinkIcon /> },
          { id: "mail", label: "Send by mail", icon: <MailIcon /> },
          { id: "message", label: "Send a message", icon: <MessageIcon /> },
          { id: "copy", label: "Copy the picture", icon: <CopyIcon /> },
        ]}
        onShare={() => {}}
      />
    </Row>
  )
}

function HandFanDemo() {
  return (
    <Row label="Five pictures">
      <HandFan pictures={some("clouds", "ceramic", "flowers", "xray", "gold-leaf")} />
    </Row>
  )
}

function PictureRowDemo() {
  return (
    <Row label="Six pictures">
      <PictureRow pictures={some("clouds", "ceramic", "flowers", "blown", "lava", "stars")} defaultOpen={1} />
    </Row>
  )
}

function LampTableDemo() {
  return (
    <Row label="Under the lamp">
      <LampTable pictures={pictures} />
    </Row>
  )
}

function BayWindowDemo() {
  return (
    <Row label="Step through">
      <BayWindow title="The bay at seven">
        <p className="text-section">Water 17°, no wind, nobody out yet.</p>
      </BayWindow>
    </Row>
  )
}

function PictureBallDemo() {
  return (
    <Row label="Many pictures">
      <PictureBall pictures={pictures} />
    </Row>
  )
}

function CurvedWallDemo() {
  return (
    <Row label="A band across a page">
      <CurvedWall pictures={pictures} />
    </Row>
  )
}

function HangingClothDemo() {
  return (
    <Row label="On two pins">
      <HangingCloth pictures={some("flowers", "clouds", "ceramic", "risograph")} />
    </Row>
  )
}

function PaperSwallowDemo() {
  return (
    <Row label="In a quiet corner">
      <PaperSwallow />
    </Row>
  )
}

function RadioDialDemo() {
  return (
    <Row label="Four places">
      <RadioDial places={[{ src: large("clouds"), name: "The bay" }, { src: large("ceramic"), name: "The workshop" }, { src: large("flowers"), name: "The garden" }, { src: large("stars"), name: "The night" }]} />
    </Row>
  )
}

const books: ShelfBook[] = [
  { title: "Tide Table", cloth: "#26415f", ink: "#f3e9d4", picture: picture("clouds"), thick: 30, tall: 206, text: "High at 6:12, low at 12:24. By Friday it will have crept round to breakfast." },
  { title: "Wax", cloth: "#d8bf8b", ink: "#2d2616", picture: picture("wool"), thick: 22, tall: 188, text: "Start at the back foot. Small circles first, then long lines, then stop." },
  { title: "Tiles of Lisbon", cloth: "#eeeae0", ink: "#203a78", picture: picture("ceramic"), thick: 38, tall: 222, text: "The blue came by sea. The white was already here, waiting in the clay." },
  { title: "Night Swimming", cloth: "#23252e", ink: "#dfe5f2", picture: picture("stars"), thick: 28, tall: 210, text: "You hear the cold before you feel it. After that it is only dark water." },
  { title: "A Garden by the Sea", cloth: "#96472f", ink: "#fbeedd", picture: picture("flowers"), thick: 34, tall: 198, text: "Plant what bends. Everything else will need a wall and an apology." },
  { title: "Shells", cloth: "#587062", ink: "#f4f1e6", picture: picture("xray"), thick: 24, tall: 216, text: "Hold one up to the window. The house inside has only one room, and it turns." },
  { title: "Low Water", cloth: "#b9c4c9", ink: "#22303a", picture: picture("relief"), thick: 20, tall: 202, text: "What the sea leaves behind is not lost. It is only waiting for the next one." },
  { title: "Salt", cloth: "#c9563a", ink: "#fdf0e2", picture: picture("lava"), thick: 26, tall: 192, text: "It gets into the bread, the hair and the door hinges. You stop noticing in May." },
  { title: "The Slow Wave", cloth: "#3a4a3f", ink: "#eef0df", picture: picture("lenticular"), thick: 32, tall: 214, text: "Everyone paddles for the first one. Let it go. The good one is behind it." },
]

function BookShelfDemo() {
  return (
    <Row label="Nine books">
      <BookShelf books={books} />
    </Row>
  )
}

function TurningRibbonDemo() {
  return (
    <Row label="Twelve pictures">
      <TurningRibbon pictures={pictures} />
    </Row>
  )
}

const folders: StackFolder[] = [
  { title: "First time", colour: "#f1e6cf", picture: large("clouds"), text: "Two hours, flat water, a long board. You will stand up." },
  { title: "Every week", colour: "#dbe5df", picture: large("wool"), text: "The same people, the same morning. It gets easier from the third." },
  { title: "Your office", colour: "#ecd8cd", picture: large("gold-leaf"), text: "Twelve to forty people. We bring lunch and dry towels." },
  { title: "One to one", colour: "#d3dde9", picture: large("xray"), text: "Only you and Marta, at whatever the sea is doing that day." },
]

function FolderStackDemo() {
  return (
    <Row label="Four ways to come">
      <FolderStack folders={folders} />
    </Row>
  )
}

const quotes: SoakedQuote[] = [
  { text: "I went for one class. That was in March.", name: "Sofia Nunes", colours: ["#8fc1e8", "#d6e9f6", "#7fb0dc"] },
  { text: "My daughter corrects my feet now.", name: "Pedro Matos", colours: ["#f6bd8e", "#fbe6cd", "#efa183"] },
  { text: "They called at seven to say sleep in, no waves.", name: "Rita Gomes", colours: ["#b3cfaa", "#e7efd8", "#93b99a"] },
]

function SoakedQuotesDemo() {
  return (
    <Row label="Three people">
      <SoakedQuotes
        className="mx-auto max-w-200"
        quotes={quotes.map((quote) => ({
          ...quote,
          media: (
            <Avatar size="sm">
              <Face name={quote.name} />
            </Avatar>
          ),
        }))}
      />
    </Row>
  )
}

function SandWordsDemo() {
  return (
    <Row label="Three lines">
      <SandWords lines={["Nothing here is urgent.", "The sea will be there tomorrow.", "Come when you can."]} />
    </Row>
  )
}

const work: WorkCard[] = [
  { title: "The new boards", text: "Shaped in Ericeira, tested by children", picture: large("scratch"), colour: "#e4e2dd" },
  { title: "Winter prints", text: "Forty photographs, one roll each", picture: large("xray"), colour: "#cfd9e4" },
  { title: "The tile wall", text: "Six hundred by hand, two broken", picture: large("ceramic"), colour: "#ece3cf" },
  { title: "Sunset club", text: "Every last Friday, bring a jumper", picture: large("lenticular"), colour: "#efcfae" },
]

function WorkPileDemo() {
  return (
    <Row label="Four pieces of work">
      <WorkPile cards={work} />
    </Row>
  )
}

const coast: CoastStop[] = [
  { name: "Peniche", lon: -9.36, lat: 39.355, picture: picture("clouds"), value: "45" },
  { name: "Ericeira", lon: -9.4, lat: 38.96, picture: picture("lenticular"), value: "60" },
  { name: "Carcavelos", lon: -9.32, lat: 38.69, picture: picture("relief"), value: "25" },
  { name: "Comporta", lon: -8.75, lat: 38.37, picture: picture("flowers"), value: "80" },
  { name: "Milfontes", lon: -8.73, lat: 37.72, picture: picture("blown"), value: "65" },
  { name: "Sagres", lon: -8.94, lat: 37.02, picture: picture("gold-leaf"), value: "90" },
]

function CoastWalkDemo() {
  return (
    <>
      <Row label="Six stops">
        <CoastWalk stops={coast} />
      </Row>
      <Row label="Stamps on their own">
        <Stamp picture={picture("lava")} name="Lava" value="45" style={{ rotate: "-3deg" }} />
        <Stamp picture={picture("butterfly")} name="Wing" value="60" style={{ rotate: "2deg" }} />
      </Row>
    </>
  )
}

function FiveSunsDemo() {
  return (
    <Row label="The first time in">
      <FiveSuns>
        <p className="text-heading font-(--weight-display)">Good to have you, António</p>
        <Button size="lg">Set up the school</Button>
      </FiveSuns>
    </Row>
  )
}

function DroppedPrintsDemo() {
  return (
    <Row label="Five prints">
      <DroppedPrints className="mx-auto my-6" pictures={some("flowers", "clouds", "blown", "gold-leaf", "xray")} />
    </Row>
  )
}

function FallingPicturesDemo() {
  return (
    <Row label="Move over the title">
      <FallingPictures pictures={pictures}>
        <h3 className="text-display-lg font-(--weight-display)">Forty summers</h3>
      </FallingPictures>
    </Row>
  )
}

function SkyHeroDemo() {
  return (
    <Row label="Scroll inside it">
      <div tabIndex={0} role="region" aria-label="The page" className="no-scrollbar h-140 w-full overflow-y-auto rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <SkyHero picture="/blocks/editorial/clouds-day.webp" title="Go outside this week" actions={<Button size="lg">Find a class</Button>}>
          <SkyWords className="mx-auto">
            We teach in Portuguese and in English, in winter and in summer, and mostly by standing next to you in cold water until something clicks.
          </SkyWords>
        </SkyHero>
      </div>
    </Row>
  )
}

const stickers: Sticker[] = [
  { art: "wave", label: "Wave sticker", x: 16, y: 30, turn: -8 },
  { art: "sun", label: "Sun sticker", x: 36, y: 52, turn: 6 },
  { art: "fish", label: "Fish sticker", x: 55, y: 24, turn: 10 },
  { art: "tile", label: "Tile sticker", x: 73, y: 50, turn: -5 },
  { art: "bread", label: "Bread sticker", x: 88, y: 26, turn: 8 },
]

function StickerFootDemo() {
  return (
    <Row label="Five stickers">
      <StickerFoot name="Maré" stickers={stickers} className="rounded-xl" />
    </Row>
  )
}

function LetterNameDemo() {
  return (
    <Row label="A name in letters">
      <LetterName name="Maré" words="wave tide sand salt board wax foam swell" className="h-72 w-full" />
    </Row>
  )
}

function FeatureShowsDemo() {
  return (
    <Row label="Three scenes">
      <FeatureShows>
        <FeatureShow title="Answers bookings">
          <ShowQueue
            people={["Leonor Santos", "Miguel Costa", "Ana Vieira"].map((name) => ({
              name,
              media: (
                <Avatar size="sm">
                  <Face name={name} />
                </Avatar>
              ),
            }))}
          />
        </FeatureShow>
        <FeatureShow title="Follows the tide">
          <ShowLevel levels={[1.2, 2.1, 3.4, 2.8, 1.6, 0.9]} unit="m" />
        </FeatureShow>
        <FeatureShow title="Finds the full days">
          <ShowFill weeks={[[40, 60, 30, 85, 50], [50, 30, 90, 40, 60], [70, 40, 50, 60, 95]]} />
        </FeatureShow>
      </FeatureShows>
    </Row>
  )
}

function DrawnSquaresDemo() {
  return (
    <Row label="Four squares">
      <DrawnSquares
        squares={[
          { title: "Tell us when you can", drawing: "tell" },
          { title: "We find your class", drawing: "match" },
          { title: "Pay after the first", drawing: "pay" },
          { title: "Your weeks, planned", drawing: "plan" },
        ]}
      />
    </Row>
  )
}

export {
  BayWindowDemo,
  BookShelfDemo,
  CoastWalkDemo,
  CurvedWallDemo,
  DrawnSquaresDemo,
  DroppedPrintsDemo,
  FallingPicturesDemo,
  FeatureShowsDemo,
  FiveSunsDemo,
  FolderStackDemo,
  HandFanDemo,
  HangingClothDemo,
  LampTableDemo,
  LetterNameDemo,
  PaperSwallowDemo,
  PictureBallDemo,
  PictureRowDemo,
  RadioDialDemo,
  SandWordsDemo,
  ShareDripDemo,
  SkyHeroDemo,
  SoakedQuotesDemo,
  StickerFootDemo,
  TurningRibbonDemo,
  WorkPileDemo,
}
