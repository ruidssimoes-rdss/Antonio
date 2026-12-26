// Every file in src/components/ui is an item of its own, named after it, but
// for these: pieces made of several files that are added together. Read by the
// registry, the install commands and the catalogue. The first file is the
// item's own.
const itemFiles: Record<string, string[]> = {
  sounds: ["sounds", "use-sounds", "sound-toggle"],
  invoice: ["invoice", "invoice-rules"],
  "invoice-lines": ["invoice-lines", "amount-input"],
}

const owners = new Map(Object.entries(itemFiles).flatMap(([item, files]) => files.map((file) => [file, item] as const)))

// The item a file ships in.
const itemOf = (file: string) => owners.get(file) ?? file

export { itemFiles, itemOf }
