import { PageHeader, PageHeaderActions, PageHeaderTitle } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { PageSections } from "@/components/ui/page-column"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"

export default function Today() {
  return (
    <>
      <PageHeader look="toprow">
        <PageHeaderTitle>Today</PageHeaderTitle>
        <PageHeaderActions
          primary={{ label: "Book a lesson" }}
          secondary={[{ label: "Export" }, { label: "Print" }, { label: "Share" }, { label: "Cancel all", variant: "destructive" }]}
        />
      </PageHeader>
      <div className="grid grid-cols-5 gap-4">
        <StatCard label="Lessons" value="18" />
        <StatCard label="Surfers" value="42" />
        <StatCard label="Boards out" value="31" />
        <StatCard label="Instructors" value="6" />
        <StatCard label="Waitlist" value="9" />
      </div>
      <h2 className="text-section text-muted-foreground">This week</h2>
      <p className="text-display font-medium">€1,280</p>
      <p className="text-display">€940</p>
      <p className="text-lg">Tides at Carcavelos</p>
      <div className="rounded-xl border shadow-paper">Swell report</div>
      <Button>Submit</Button>
      <Dialog>
        <DialogContent>
          <Dialog />
        </DialogContent>
      </Dialog>
      <p className="text-sm hover:font-medium">Tide table</p>
      <div className="rounded-md border-l-4 border-primary p-4">Offshore wind until noon</div>
      <PageSections className="gap-6" />
      <Card>
        <Card>Next lesson: Carcavelos, 09:30 &mdash; 6 surfers</Card>
      </Card>
    </>
  )
}
