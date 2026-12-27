import {
  BookOpenIcon,
  CalendarIcon,
  ChevronDownIcon,
  ClockIcon,
  FileTextIcon,
  HomeIcon,
  LayersIcon,
  MenuSquareIcon,
  SchoolIcon,
  TagIcon,
  WavesIcon,
} from "@/components/icons"
import { BoxIcon } from "@/components/site-icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrandMark } from "@/components/ui/brand-mark"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { NavItem, NavItemTrailing } from "@/components/ui/nav-item"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import { AccountCardExample } from "./relatives"
import { Row } from "./row"

const navItems = [
  { title: "Overview", icon: HomeIcon, isActive: true },
  { title: "Bookings", icon: CalendarIcon },
  { title: "Schools", icon: SchoolIcon },
  { title: "Releases", icon: TagIcon, count: "1" },
]

// Groups that fold. Recents starts closed.
const foldGroups = [
  {
    title: "Projects",
    open: true,
    items: [
      { title: "Maré 2.4", icon: TagIcon },
      { title: "Help centre", icon: BookOpenIcon },
    ],
  },
  {
    title: "Lessons",
    open: true,
    items: [
      { title: "Lesson plans", icon: FileTextIcon },
      { title: "Timetable", icon: MenuSquareIcon },
    ],
  },
  {
    title: "Recents",
    open: false,
    items: [
      { title: "Booking MR-4820", icon: ClockIcon },
      { title: "Weather holds", icon: LayersIcon },
    ],
  },
]

function SidebarDemo() {
  return (
    <>
    <Row label="With header, menu and footer">
      {/* A set width, so the page keeps its size when the sidebar gives its space back. */}
      <div className="relative h-120 w-160 max-w-full overflow-hidden rounded-lg border">
        <SidebarProvider className="h-full min-h-full">
          <Sidebar className="absolute h-full">
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg">
                    <BoxIcon />
                    <div className="flex flex-col">
                      <span className="font-medium">Maré</span>
                      <span className="text-xs text-muted-foreground">
                        Maré 2.4 in review
                      </span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <NavItem href="#" active={item.isActive}>
                          <item.icon />
                          {item.title}
                          {item.count && <NavItemTrailing>{item.count}</NavItemTrailing>}
                        </NavItem>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              {foldGroups.map((group) => (
                <Collapsible key={group.title} defaultOpen={group.open}>
                  <SidebarGroup>
                    <SidebarGroupLabel render={<CollapsibleTrigger />}>
                      {group.title}
                      <ChevronDownIcon className="ml-auto size-3.5" />
                    </SidebarGroupLabel>
                    <CollapsibleContent>
                      <SidebarGroupContent>
                        <SidebarMenu>
                          {group.items.map((item) => (
                            <SidebarMenuItem key={item.title}>
                              <NavItem href="#">
                                <item.icon />
                                {item.title}
                              </NavItem>
                            </SidebarMenuItem>
                          ))}
                        </SidebarMenu>
                      </SidebarGroupContent>
                    </CollapsibleContent>
                  </SidebarGroup>
                </Collapsible>
              ))}
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg">
                    <Avatar size="sm">
                      <AvatarFallback>AF</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium">António Ferreira</span>
                      <span className="text-xs text-muted-foreground">
                        Head of Product
                      </span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>
          <SidebarInset>
            <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger className="-ml-1" />
              <span className="text-sm font-medium">Overview</span>
            </header>
            <div className="flex flex-1 flex-col gap-2 p-4 text-sm text-muted-foreground">
              <p>128 bookings this week. Maré 2.4 tag due Fri 4 Dec.</p>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </Row>
    <Row label="Folds to icons (Cmd B or the toggle)">
      <div className="relative h-120 w-160 max-w-full overflow-hidden rounded-lg border">
        <SidebarProvider className="h-full min-h-full">
          <Sidebar collapsible="icon" className="absolute h-full">
            <SidebarHeader>
              <SidebarMenuButton size="lg" render={<div />}>
                <BrandMark>
                  <WavesIcon />
                </BrandMark>
                <span className="flex flex-col">
                  <span className="font-medium">Maré</span>
                  <span className="text-xs text-muted-foreground">Maré 2.4 in review</span>
                </span>
              </SidebarMenuButton>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton isActive={item.isActive} tooltip={item.title}>
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                        {item.count && <SidebarMenuBadge>{item.count}</SidebarMenuBadge>}
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              {foldGroups.slice(0, 2).map((group) => (
                <Collapsible key={group.title} defaultOpen={group.open}>
                  <SidebarGroup>
                    <SidebarGroupLabel render={<CollapsibleTrigger />}>
                      {group.title}
                      <ChevronDownIcon className="ml-auto size-3.5" />
                    </SidebarGroupLabel>
                    <CollapsibleContent>
                      <SidebarGroupContent>
                        <SidebarMenu>
                          {group.items.map((item) => (
                            <SidebarMenuItem key={item.title}>
                              <SidebarMenuButton tooltip={item.title}>
                                <item.icon />
                                <span>{item.title}</span>
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          ))}
                        </SidebarMenu>
                      </SidebarGroupContent>
                    </CollapsibleContent>
                  </SidebarGroup>
                </Collapsible>
              ))}
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg" tooltip="António Ferreira">
                    <Avatar>
                      <AvatarFallback>AF</AvatarFallback>
                    </Avatar>
                    <span className="flex flex-col">
                      <span className="font-medium">António Ferreira</span>
                      <span className="text-xs text-muted-foreground">Head of Product</span>
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger className="-ml-1" />
              <span className="text-sm font-medium">Overview</span>
            </header>
            <div className="flex flex-1 flex-col gap-2 p-4 text-sm text-muted-foreground">
              <p>128 bookings this week. Maré 2.4 tag due Fri 4 Dec.</p>
            </div>
          </div>
        </SidebarProvider>
      </div>
    </Row>
      <AccountCardExample />
    </>
  )
}

export { SidebarDemo }
