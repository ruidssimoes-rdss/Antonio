import { editorialEntries, editorialPack } from "@/canvas/blocks/editorial-page"
import { gapEntry } from "@/canvas/gap"
import type { BlockManifestEntry, PackManifest } from "@/canvas/manifest"

// Every block Canvas can place and every pack it can start from, gathered
// from the entries beside the blocks. Canvas reads only this.
const manifest: BlockManifestEntry[] = [...editorialEntries, gapEntry]
const packs: PackManifest[] = [editorialPack]

const entryOf = (id: string) => manifest.find((entry) => entry.id === id || entry.aliases?.includes(id))
const packOf = (id: string) => packs.find((pack) => pack.id === id)

export { entryOf, manifest, packOf, packs }
