import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import { Row } from "./row"

function SkeletonDemo() {
  return (
    <>
    <Row label="Avatar and name">
      <div className="flex items-center gap-4">
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="grid gap-2">
          <Skeleton className="h-4 w-37.5" />
          <Skeleton className="h-4 w-25" />
        </div>
      </div>
    </Row>
    <Row label="Text">
      <div className="flex w-full max-w-sm flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </Row>
    <Row label="Card">
      <Card className="w-full max-w-xs">
        <CardHeader>
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="aspect-video w-full" />
        </CardContent>
      </Card>
    </Row>
    <Row label="Form">
      <div className="flex w-full max-w-sm flex-col gap-7">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-full" />
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-full" />
        </div>
        <Skeleton className="h-8 w-24" />
      </div>
    </Row>
    <Row label="Circle, an avatar's place" id="circle">
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" className="size-8 shrink-0" />
        <Skeleton shape="circle" className="size-10 shrink-0" />
        <div className="grid gap-2">
          <Skeleton className="h-4 w-37.5" />
          <Skeleton className="h-4 w-25" />
        </div>
      </div>
    </Row>
    <Row label="Table">
      <div className="flex w-full max-w-md flex-col gap-2">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex gap-4">
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    </Row>
    </>
  )
}

export { SkeletonDemo }
