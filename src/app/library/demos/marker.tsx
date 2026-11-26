import { CheckIcon, CircleUserIcon, FileTextIcon, GitBranchIcon, SearchIcon } from "@/components/icons"

import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"

import { Row } from "./row"

function MarkerDemo() {
  return (
    <>
      <Row label="Default">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Marker>
            <MarkerContent>Release 1.0 notes updated</MarkerContent>
          </Marker>
          <Marker>
            <MarkerIcon>
              <CircleUserIcon />
            </MarkerIcon>
            <MarkerContent>Tomás Amaro joined the chat</MarkerContent>
          </Marker>
          <Marker role="status">
            <MarkerIcon>
              <Spinner />
            </MarkerIcon>
            <MarkerContent>Checking tokens in Night mode</MarkerContent>
          </Marker>
          <Marker render={<a href="#" />}>
            <MarkerIcon>
              <FileTextIcon />
            </MarkerIcon>
            <MarkerContent>Open the Foundations page</MarkerContent>
          </Marker>
        </div>
      </Row>
      <Row label="Border">
        <div className="flex w-full max-w-md flex-col gap-3">
          <Marker variant="border">
            <MarkerIcon>
              <GitBranchIcon />
            </MarkerIcon>
            <MarkerContent>Switched to library-pages</MarkerContent>
          </Marker>
          <Marker variant="border">
            <MarkerIcon>
              <SearchIcon />
            </MarkerIcon>
            <MarkerContent>Reviewed 12 pieces in the Library</MarkerContent>
          </Marker>
        </div>
      </Row>
      <Row label="Separator">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Marker variant="separator">
            <MarkerContent>Fri 4 Dec</MarkerContent>
          </Marker>
          <Marker variant="separator">
            <MarkerIcon>
              <CheckIcon />
            </MarkerIcon>
            <MarkerContent>Release 1.0 tagged</MarkerContent>
          </Marker>
        </div>
      </Row>
    </>
  )
}

export { MarkerDemo }
