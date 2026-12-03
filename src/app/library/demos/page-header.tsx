"use client"

import { CopyIcon, DownloadIcon, PlusIcon, TrashIcon } from "@/components/icons"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"

import { demoColumns, Row } from "./row"

// A set width, so the header has room for its actions at desktop width; the
// phone width toggle shows the folded form.
function PageHeaderDemo() {
  return (
    <div className={demoColumns["2xl"]}>
      <Row label="Top row of the app panel">
        <PageHeader look="toprow">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Bookings</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>Overview</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <SearchInput aria-label="Search bookings" placeholder="Search" />
          <PageHeaderActions primary={{ label: "New booking" }} />
        </PageHeader>
      </Row>
      <Row label="With breadcrumb, primary and secondary actions">
        <PageHeader>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Releases</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Maré app</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Maré 2.4</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle level={2}>Maré 2.4</PageHeaderTitle>
              <PageHeaderDescription>Owned by Tiago Mendes. Tag due Fri 4 Dec.</PageHeaderDescription>
            </PageHeaderContent>
            <PageHeaderActions
              secondary={[
                { label: "Duplicate", icon: CopyIcon },
                { label: "Export", icon: DownloadIcon },
              ]}
              primary={{ label: "Tag release" }}
            />
          </PageHeaderRow>
        </PageHeader>
      </Row>
      <Row label="Without breadcrumb">
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle level={2}>Bookings</PageHeaderTitle>
              <PageHeaderDescription>1,248 bookings across seven schools.</PageHeaderDescription>
            </PageHeaderContent>
            <PageHeaderActions
              secondary={[{ label: "Delete drafts", icon: TrashIcon, variant: "destructive" }]}
              primary={{ label: "New booking", icon: PlusIcon }}
            />
          </PageHeaderRow>
        </PageHeader>
      </Row>
      <Row label="Centred, heading a section of a site">
        <PageHeader align="center">
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle level={2}>Lessons for every tide</PageHeaderTitle>
              <PageHeaderDescription>Small groups on seven beaches.</PageHeaderDescription>
            </PageHeaderContent>
            <PageHeaderActions primary={{ label: "See the lessons" }} />
          </PageHeaderRow>
        </PageHeader>
      </Row>
      <Row label="Title only">
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle level={2}>Changelog</PageHeaderTitle>
            </PageHeaderContent>
          </PageHeaderRow>
        </PageHeader>
      </Row>
    </div>
  )
}

export { PageHeaderDemo }
