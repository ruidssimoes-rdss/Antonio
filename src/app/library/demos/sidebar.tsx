import {
  BookOpenIcon,
  BoxIcon,
  ChevronDownIcon,
  ClockIcon,
  FileTextIcon,
  HomeIcon,
  LayersIcon,
  LibraryIcon,
  MenuSquareIcon,
  PaletteIcon,
  TagIcon,
} from "@/components/icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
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

import { Row } from "./row"

const navItems = [
  { title: "Overview", icon: HomeIcon, isActive: true },
  { title: "Foundations", icon: PaletteIcon },
  { title: "Library", icon: LibraryIcon },
  { title: "Releases", icon: TagIcon, badge: "1" },
]

// Groups that fold. Recents starts closed.
const foldGroups = [
  {
    title: "Projects",
    open: true,
    items: [
      { title: "Release 1.0", icon: TagIcon },
      { title: "Docs site", icon: BookOpenIcon },
    ],
  },
  {
    title: "Library",
    open: true,
    items: [
      { title: "Forms", icon: FileTextIcon },
      { title: "Menus", icon: MenuSquareIcon },
    ],
  },
  {
    title: "Recents",
    open: false,
    items: [
      { title: "Slider", icon: ClockIcon },
      { title: "Tabs", icon: LayersIcon },
    ],
  },
]

function SidebarDemo() {
  return (
    <>
    <Row label="With header, menu and footer">
      {/* A set width, so the page keeps its size when the sidebar gives its space back. */}
      <div className="relative h-[480px] w-160 max-w-full overflow-hidden rounded-lg border">
        <SidebarProvider className="h-full min-h-full">
          <Sidebar className="absolute h-full">
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg">
                    <BoxIcon />
                    <div className="flex flex-col">
                      <span className="font-medium">António</span>
                      <span className="text-xs text-muted-foreground">
                        Release 1.0
                      </span>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Design kit</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          render={<a href="#" />}
                          isActive={item.isActive}
                        >
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                        {item.badge && (
                          <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                        )}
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
                              <SidebarMenuButton render={<a href="#" />}>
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
                  <SidebarMenuButton size="lg">
                    <Avatar size="sm">
                      <AvatarFallback>TA</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium">Tomás Amaro</span>
                      <span className="text-xs text-muted-foreground">
                        Day mode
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
              <p>63 pieces in the Library. Release 1.0 tag due Fri 4 Dec.</p>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </Row>
    </>
  )
}

export { SidebarDemo }
