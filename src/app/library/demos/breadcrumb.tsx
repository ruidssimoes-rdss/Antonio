"use client"

import * as React from "react"
import { SlashIcon } from "@/components/site-icons"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSection,
  BreadcrumbSeparator,
  BreadcrumbSwitcher,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PageHeader } from "@/components/ui/page-header"

import { Row } from "./row"

const views = [
  { value: "profile", label: "Profile" },
  { value: "notifications", label: "Notifications" },
  { value: "lessons", label: "Lessons" },
  { value: "payouts", label: "Payouts" },
  { value: "danger", label: "Danger zone" },
]

// An app page's trail (App Shell's breadcrumb): the section, then its views
// in a switcher. Shown here on a top row, which styles it as the strip does.
function SwitcherRow() {
  const [view, setView] = React.useState("profile")
  const current = views.find((each) => each.value === view) ?? views[0]
  return (
    <div className="w-120 max-w-full">
      <PageHeader look="toprow">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Settings</BreadcrumbSection>
            <BreadcrumbSwitcher label={current.label} aria-label={`Settings view: ${current.label}`}>
              <DropdownMenuRadioGroup value={view} onValueChange={(value) => setView(String(value))}>
                {views.map((each) => (
                  <React.Fragment key={each.value}>
                    {each.value === "danger" && <DropdownMenuSeparator />}
                    <DropdownMenuRadioItem value={each.value} variant={each.value === "danger" ? "destructive" : undefined} closeOnClick>
                      {each.label}
                    </DropdownMenuRadioItem>
                  </React.Fragment>
                ))}
              </DropdownMenuRadioGroup>
            </BreadcrumbSwitcher>
          </BreadcrumbList>
        </Breadcrumb>
      </PageHeader>
    </div>
  )
}

function BreadcrumbDemo() {
  return (
    <>
    <Row label="App top row: the section, then a view switcher">
      <SwitcherRow />
    </Row>
    <Row label="Default">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Maré</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Schools</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Ericeira</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Row>
    <Row label="Custom separator">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Maré</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <SlashIcon />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Bookings</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <SlashIcon />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>Refunds</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Row>
    <Row label="Collapsed, with a menu">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Maré</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <BreadcrumbEllipsis />
                <span className="sr-only">Show hidden pages</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Schools</DropdownMenuItem>
                <DropdownMenuItem>Ericeira</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Instructors</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Miguel Costa</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Row>
    <Row label="Collapsed, no menu">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Maré</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Maré 2.4</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Row>
    </>
  )
}

export { BreadcrumbDemo }
