import { Badge } from "@/components/ui/badge"

// The one mark an experimental piece or block carries wherever it is named:
// the trail, the Catalogue's rows and tiles, Search. It installs and works;
// no real screen uses it yet.
function ExperimentalTag({ className }: { className?: string }) {
  return (
    <Badge look="status" tone="neutral" className={className}>
      Experimental
    </Badge>
  )
}

export { ExperimentalTag }
