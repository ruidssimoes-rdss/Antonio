"use client"

import { ArrowDownIcon, CopyIcon, PlusIcon, TrashIcon } from "@/components/icons"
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

import { Row } from "./row"

// A set width, so the header has room for its actions at desktop width; the
// phone width toggle shows the folded form.
function PageHeaderDemo() {
  return (
    <div className="flex w-2xl max-w-full flex-col gap-8">
      <Row label="With breadcrumb, primary and secondary actions">
        <PageHeader>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#">António</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Release 1.0</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle>Release 1.0</PageHeaderTitle>
              <PageHeaderDescription>Owned by Tomás Amaro. Tag due Fri 4 Dec.</PageHeaderDescription>
            </PageHeaderContent>
            <PageHeaderActions
              secondary={[
                { label: "Duplicate", icon: CopyIcon },
                { label: "Export", icon: ArrowDownIcon },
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
              <PageHeaderTitle>Tokens</PageHeaderTitle>
              <PageHeaderDescription>1,248 tokens across Day and Night.</PageHeaderDescription>
            </PageHeaderContent>
            <PageHeaderActions
              secondary={[{ label: "Delete unused", icon: TrashIcon, variant: "destructive" }]}
              primary={{ label: "New token", icon: PlusIcon }}
            />
          </PageHeaderRow>
        </PageHeader>
      </Row>
      <Row label="Title only">
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle>Changelog</PageHeaderTitle>
            </PageHeaderContent>
          </PageHeaderRow>
        </PageHeader>
      </Row>
    </div>
  )
}

export { PageHeaderDemo }
