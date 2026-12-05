import { CheckIcon, CircleUserIcon, FileTextIcon, SearchIcon } from "@/components/icons"
import { GitBranchIcon } from "@/components/site-icons"

import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"

import { Row } from "./row"

function MarkerDemo() {
  return (
    <>
      <Row label="Default">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Marker>
            <MarkerContent>Maré 2.4 notes updated</MarkerContent>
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
            <MarkerContent>Checking the swell at Ericeira</MarkerContent>
          </Marker>
          <Marker render={<a href="#" />}>
            <MarkerIcon>
              <FileTextIcon />
            </MarkerIcon>
            <MarkerContent>Open the booking policy</MarkerContent>
          </Marker>
        </div>
      </Row>
      <Row label="Border">
        <div className="flex w-full max-w-md flex-col gap-3">
          <Marker variant="border">
            <MarkerIcon>
              <GitBranchIcon />
            </MarkerIcon>
            <MarkerContent>Switched to weather-holds</MarkerContent>
          </Marker>
          <Marker variant="border">
            <MarkerIcon>
              <SearchIcon />
            </MarkerIcon>
            <MarkerContent>Reviewed 12 bookings in Peniche</MarkerContent>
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
            <MarkerContent>Maré 2.4 tagged</MarkerContent>
          </Marker>
        </div>
      </Row>
    </>
  )
}

export { MarkerDemo }
