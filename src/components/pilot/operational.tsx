"use client"

import * as React from "react"
import { BarChart, XAxis } from "recharts"

import { SearchIcon } from "@/components/icons"
import { AppShell } from "@/components/ui/app-shell"
import { Breadcrumb, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartBar, ChartContainer } from "@/components/ui/chart"
import { DataTable } from "@/components/ui/data-table"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { PageActions, PageRow, PageSections } from "@/components/ui/page-column"
import { PageHeader, PageHeaderActions, PageHeaderRow, PageHeaderTitle } from "@/components/ui/page-header"
import { Separator } from "@/components/ui/separator"
import { StatCard } from "@/components/ui/stat-card"

import { BookingStatus, bookings, brand, columns, euros, figures, hours, nav, phoneRow, schools, settings } from "./data"

function OperationalScreen() {
  const [school, setSchool] = React.useState("Ericeira")
  const open = bookings[4]
  return (
    <AppShell
      id="pilot-operational"
      contentAlign="top"
      brand={brand}
      nav={nav.map((each) => ({ ...each, active: each.label === "Bookings" }))}
      settings={settings}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Bookings</BreadcrumbSection>
            <BreadcrumbPage>Today</BreadcrumbPage>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderTitle>Today</PageHeaderTitle>
            <PageHeaderActions primary={{ label: "New booking" }} />
          </PageHeaderRow>
        </PageHeader>
      }
      aside={{
        title: open.student,
        children: (
          <PageSections>
            <Card>
              <CardHeader>
                <CardTitle>Booking</CardTitle>
                <CardDescription>{open.id}</CardDescription>
              </CardHeader>
              <CardContent>
                <DescriptionList>
                  <DescriptionItem>
                    <DescriptionTerm>Status</DescriptionTerm>
                    <DescriptionDetails>
                      <BookingStatus status={open.status} />
                    </DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>When</DescriptionTerm>
                    <DescriptionDetails numeric>Today, {open.time}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>Instructor</DescriptionTerm>
                    <DescriptionDetails>{open.instructor}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>Price</DescriptionTerm>
                    <DescriptionDetails numeric>{euros.format(open.price)}</DescriptionDetails>
                  </DescriptionItem>
                </DescriptionList>
              </CardContent>
            </Card>
            <Separator />
            <Card>
              <CardHeader>
                <CardTitle>Note for the instructor</CardTitle>
              </CardHeader>
              <CardContent>Second lesson. Stood up twice last week and wants to try a turn. Size 38 boots.</CardContent>
            </Card>
            <PageActions>
              <Button variant="outline">Reschedule</Button>
              <Button variant="ghost">Message student</Button>
            </PageActions>
          </PageSections>
        ),
      }}
    >
      <PageSections>
        <PageRow>
          {figures.map((each) => (
            <StatCard key={each.label} label={each.label} value={each.value} />
          ))}
        </PageRow>

        <PageRow>
          {schools.map((each) => (
            <Card key={each.name} selected={school === each.name} onSelect={() => setSchool(each.name)}>
              <CardHeader>
                <CardTitle>{each.name}</CardTitle>
                <CardDescription>{each.instructor}</CardDescription>
              </CardHeader>
              <CardContent>{each.lessons} lessons today</CardContent>
            </Card>
          ))}
        </PageRow>

        <Card>
          <CardHeader>
            <CardTitle>Lessons by hour</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{ value: { label: "Lessons", color: "var(--primary)" } }} aria-label="Lessons by hour today">
              <BarChart accessibilityLayer data={hours}>
                <XAxis dataKey="hour" tickLine={false} axisLine={false} />
                <ChartBar dataKey="value" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable id="pilot-bookings" columns={columns} data={bookings} getRowId={(row) => row.id} toolbar="none" pagination={false} phoneRow={phoneRow} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Waiting list</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              id="pilot-waiting"
              columns={columns}
              data={[]}
              toolbar="none"
              pagination={false}
              phoneRow={phoneRow}
              empty={
                <Empty kind="filtered" size="card">
                  <EmptyHeader>
                    <EmptyMedia>
                      <SearchIcon />
                    </EmptyMedia>
                    <EmptyTitle>Nobody waiting in {school}</EmptyTitle>
                    <EmptyDescription>Choose another school, or clear the filter.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              }
            />
          </CardContent>
        </Card>
      </PageSections>
    </AppShell>
  )
}

export { OperationalScreen }
