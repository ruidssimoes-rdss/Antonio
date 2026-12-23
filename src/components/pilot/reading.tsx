import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MediaSlot } from "@/components/ui/media-slot"
import { Note } from "@/components/ui/note"
import { PageSection, ReadingColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@/components/ui/page-header"
import { Prose } from "@/components/ui/prose"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

function ReadingScreen() {
  return (
    <main>
      <ReadingColumn>
        <PageHeader>
          <PageHeaderContent>
            <PageHeaderTitle>Teaching the first lesson, from the sand to the white water</PageHeaderTitle>
            <PageHeaderDescription>What a new instructor needs for the first two hours with a group of six.</PageHeaderDescription>
          </PageHeaderContent>
        </PageHeader>

        <MediaSlot ratio="16:9" src="/blocks/editorial/clouds-day.webp" srcDark="/blocks/editorial/clouds-night.webp" alt="The sky over the beach before a lesson" />

        <Prose>
          <p>
            Every lesson starts on the sand: the warm up, the parts of the board, how to carry it, and the pop up, ten times each. Nobody goes in the water until all
            four are done, however good the waves look.
          </p>
          <p>
            Draw the board in the sand and have each student lie on it. Check where their chest is. Too far back and the nose lifts; too far forward and it dives.
          </p>
          <h2>The pop up</h2>
          <p>
            Hands flat beside the chest, push up, bring the back foot to the tail, then the front foot between the hands. Look up, not down. Teach it in three counts
            and only join them once each count is clean.
          </p>
          <ul>
            <li>Watch the back foot first. Most students bring it up too far forward.</li>
            <li>Then watch the eyes. A student who looks at their feet will fall towards them.</li>
            <li>Ten clean pop ups on the sand is enough. After that, legs get tired.</li>
          </ul>
          <blockquote>
            <p>Praise the part that went right before you name what to fix.</p>
          </blockquote>
        </Prose>

        <Note title="Good to know">A student who has not stood by the tenth wave goes back to the sand for two minutes, then tries again.</Note>

        <PageSection>
          <PageHeader size="section">
            <PageHeaderTitle>Which board for whom</PageHeaderTitle>
          </PageHeader>
          <Table bordered>
            <TableHeader>
              <TableRow>
                <TableHead>Weight</TableHead>
                <TableHead>Board</TableHead>
                <TableHead>Fins</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["Up to 50 kg", "7 foot soft top", "Three, small"],
                ["50 to 75 kg", "8 foot soft top", "Three, medium"],
                ["Over 75 kg", "9 foot soft top", "Three, large"],
              ].map((row) => (
                <TableRow key={row[0]}>
                  {row.map((cell) => (
                    <TableCell key={cell}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </PageSection>

        <Card>
          <CardHeader>
            <CardTitle>Before the next chapter</CardTitle>
          </CardHeader>
          <CardContent>Teach the three counts to a friend on dry sand. If they can say them back to you without looking, you are ready for a group.</CardContent>
        </Card>
      </ReadingColumn>
    </main>
  )
}

export { ReadingScreen }
