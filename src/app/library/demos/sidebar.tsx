import {
  BoxIcon,
  HomeIcon,
  LibraryIcon,
  PaletteIcon,
  TagIcon,
} from "@/components/icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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

function SidebarDemo() {
  return (
    <>
    <Row label="With header, menu and footer">
      <div className="relative h-[480px] w-full overflow-hidden rounded-lg border">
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
