import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { EdgeTabsExample } from "./relatives"
import { Row } from "./row"

function TabsDemo() {
  return (
    <>
      <Row label="Default">
        {/* A set width, so the bar and panel stay put when the panel's text changes. */}
        <Tabs defaultValue="overview" className="w-96 max-w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="lessons">Lessons</TabsTrigger>
            <TabsTrigger value="kit">Kit</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="text-muted-foreground">
            Seven schools on the coast, from Nazaré to Sagres.
          </TabsContent>
          <TabsContent value="lessons" className="text-muted-foreground">
            Beginner, Improver and Private, in Ericeira, Peniche, Costa da
            Caparica, Carcavelos, Nazaré and Sagres.
          </TabsContent>
          <TabsContent value="kit" className="text-muted-foreground">
            Every lesson includes a board and a wetsuit in the right size.
          </TabsContent>
        </Tabs>
      </Row>
      <EdgeTabsExample />
    </>
  )
}

export { TabsDemo }
