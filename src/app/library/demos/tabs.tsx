import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function TabsDemo() {
  return (
    <>
    {/* A set width, so the bar and panel stay put when the panel's text changes. */}
    <Tabs defaultValue="overview" className="w-96 max-w-full">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="pieces">Pieces</TabsTrigger>
        <TabsTrigger value="tokens">Tokens</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-muted-foreground">
        Twelve core pieces, in light and dark.
      </TabsContent>
      <TabsContent value="pieces" className="text-muted-foreground">
        Button, Field, Select, Checkbox, Switch, Tabs, Badge, Table, Card,
        Dialog, Menu and Nav item.
      </TabsContent>
      <TabsContent value="tokens" className="text-muted-foreground">
        Every colour, radius and type size lives in one theme file.
      </TabsContent>
    </Tabs>
    </>
  )
}

export { TabsDemo }
