"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AppShell } from "@/components/ui/app-shell"
import { Breadcrumb, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { FocusedColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@/components/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

import { brand, nav, settings } from "./data"

const zones = [
  { value: "Europe/Lisbon", label: "Lisbon (GMT+0)" },
  { value: "Atlantic/Azores", label: "Azores (GMT-1)" },
]

const messages = [
  { id: "booked", label: "New booking", line: "An email each time someone books.", on: true },
  { id: "cancelled", label: "Cancelled booking", line: "An email and a text, at once.", on: true },
  { id: "weekly", label: "Week ahead", line: "Every Sunday at 18:00.", on: false },
]

function FocusedScreen() {
  return (
    <AppShell
      id="pilot-focused"
      contentAlign="top"
      brand={brand}
      nav={nav}
      settings={{ ...settings, active: true }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Settings</BreadcrumbSection>
            <BreadcrumbPage>School</BreadcrumbPage>
          </BreadcrumbList>
        </Breadcrumb>
      }
    >
      <FocusedColumn>
        <PageHeader>
          <PageHeaderContent>
            <PageHeaderTitle>School settings</PageHeaderTitle>
            <PageHeaderDescription>What students see, and which messages you get.</PageHeaderDescription>
          </PageHeaderContent>
        </PageHeader>

        <Card>
          <CardHeader>
            <CardTitle>School</CardTitle>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input id="name" defaultValue="Maré Ericeira" />
              </Field>
              <Field data-invalid>
                <FieldLabel htmlFor="phone">Phone</FieldLabel>
                <Input id="phone" defaultValue="+351 261 86" aria-invalid />
                <FieldError>This number is three digits short.</FieldError>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lessons</CardTitle>
            <CardDescription>Used for every new lesson. Booked ones stay as they are.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="zone">Time zone</FieldLabel>
                <Select items={zones} defaultValue="Europe/Lisbon">
                  <SelectTrigger id="zone">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {zones.map((each) => (
                      <SelectItem key={each.value} value={each.value}>
                        {each.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="places">Places in a group</FieldLabel>
                <Input id="places" inputMode="numeric" defaultValue="6" />
                <FieldDescription>Six is the most one instructor may take.</FieldDescription>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              {messages.map((each) => (
                <Field key={each.id} orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor={each.id}>{each.label}</FieldLabel>
                    <FieldDescription>{each.line}</FieldDescription>
                  </FieldContent>
                  <Switch id={each.id} defaultChecked={each.on} />
                </Field>
              ))}
            </FieldGroup>
          </CardContent>
        </Card>

        <Button>Save changes</Button>

        <Card>
          <CardHeader>
            <CardTitle>Close the school</CardTitle>
            <CardDescription>Students can no longer book. The 9 booked lessons are cancelled.</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="destructive" />}>Close the school</AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Close Maré Ericeira?</AlertDialogTitle>
                  <AlertDialogDescription>The 9 booked lessons are cancelled and paid back. This cannot be undone.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep it open</AlertDialogCancel>
                  <AlertDialogAction variant="destructive">Close the school</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </FocusedColumn>
    </AppShell>
  )
}

export { FocusedScreen }
