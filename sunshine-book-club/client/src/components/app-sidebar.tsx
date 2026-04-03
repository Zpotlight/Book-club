import {
  LayoutDashboard,
  ListOrdered,
  BookOpen,
  CheckCircle2,
  Trophy,
  BookMarked,
  Users,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Queue", url: "/queue", icon: ListOrdered },
  { title: "Current Read", url: "/current", icon: BookOpen },
  { title: "Completed", url: "/completed", icon: CheckCircle2 },
];

const leaderboardItems = [
  { title: "Books Leaderboard", url: "/leaderboard/books", icon: Trophy },
  { title: "Book Worm", url: "/leaderboard/bookworm", icon: BookMarked },
];

const manageItems = [
  { title: "Members", url: "/members", icon: Users },
];

function BookClubLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      width="32"
      height="32"
      fill="none"
      aria-label="Book Club"
    >
      {/* Open book shape */}
      <rect x="4" y="8" width="14" height="22" rx="2" fill="hsl(36, 95%, 50%)" />
      <rect x="22" y="8" width="14" height="22" rx="2" fill="hsl(30, 90%, 48%)" />
      {/* Spine */}
      <rect x="18" y="6" width="4" height="26" rx="1" fill="hsl(24, 85%, 42%)" />
      {/* Page lines left */}
      <line x1="7" y1="14" x2="15" y2="14" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
      <line x1="7" y1="18" x2="15" y2="18" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
      <line x1="7" y1="22" x2="13" y2="22" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
      {/* Page lines right */}
      <line x1="25" y1="14" x2="33" y2="14" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
      <line x1="25" y1="18" x2="33" y2="18" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
      <line x1="25" y1="22" x2="31" y2="22" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
      {/* Star on top */}
      <path d="M20 3l1.2 2.4 2.6.4-1.9 1.8.4 2.6L20 9l-2.3 1.2.4-2.6-1.9-1.8 2.6-.4L20 3z" fill="#16A34A" />
    </svg>
  );
}

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="px-4 pt-5 pb-2">
        <Link href="/" className="flex items-center gap-3 group">
          <BookClubLogo />
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight leading-tight text-foreground">
              Book Club
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 pt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 px-3 mb-1">
            Library
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={
                      item.url === "/"
                        ? location === "/"
                        : location.startsWith(item.url)
                    }
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 px-3 mb-1">
            Leaderboards
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {leaderboardItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 px-3 mb-1">
            Manage
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {manageItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 py-3 border-t border-sidebar-border">
        <p className="text-[11px] text-muted-foreground/50 font-medium">
          Book Club
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
