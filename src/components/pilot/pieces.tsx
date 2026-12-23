"use client"

import { SearchIcon } from "@/components/icons"
import { AppShell } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { FocusedColumn, PageSections, ReadingColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@/components/ui/page-header"
import { SiteColumn } from "@/components/ui/site-column"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { bookings, brand, euros, nav, settings } from "./data"

// One set of pieces, the same code each time: only what it stands in changes.
function Pieces() {
  return (
    <>
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Lessons in Ericeira</PageHeaderTitle>
          <PageHeaderDescription>Three this morning, two to confirm.</PageHeaderDescription>
        </PageHeaderContent>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Tide</CardTitle>
          <CardDescription>High at 11:20</CardDescription>
        </CardHeader>
        <CardContent>Start at the north end and walk the group south as the water comes in.</CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>This morning</CardTitle>
        </CardHeader>
        <CardContent>
          <Table bordered>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.slice(0, 3).map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.time}</TableCell>
                  <TableCell>{row.student}</TableCell>
                  <TableCell>{euros.format(row.price)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Add a student</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input defaultValue="Inês Lopes" />
            </Field>
            <Button>Add student</Button>
          </FieldGroup>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Waiting list</CardTitle>
        </CardHeader>
        <CardContent>
          <Empty bordered>
            <EmptyHeader>
              <EmptyMedia>
                <SearchIcon />
              </EmptyMedia>
              <EmptyTitle>Nobody waiting</EmptyTitle>
              <EmptyDescription>New names show here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    </>
  )
}

function PiecesScreen({ mood }: { mood: string }) {
  if (mood === "operational")
    return (
      <AppShell id="pilot-pieces" contentAlign="top" brand={brand} nav={nav} settings={settings}>
        <PageSections>
          <Pieces />
        </PageSections>
      </AppShell>
    )
  if (mood === "reading")
    return (
      <ReadingColumn>
        <Pieces />
      </ReadingColumn>
    )
  if (mood === "site")
    return (
      <SiteColumn>
        <PageSections>
          <Pieces />
        </PageSections>
      </SiteColumn>
    )
  if (mood === "focused")
    return (
      <FocusedColumn>
        <Pieces />
      </FocusedColumn>
    )
  return (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogTitle>Lessons</DialogTitle>
        <PageSections>
          <Pieces />
        </PageSections>
      </DialogContent>
    </Dialog>
  )
}

export { PiecesScreen }
