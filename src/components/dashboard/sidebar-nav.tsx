"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Briefcase,
  FolderKanban,
  Heart,
  Home,
  LogOut,
  PlusCircle,
  Rocket,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { user } from "@/lib/placeholder-data";

export function SidebarNav() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Rocket className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-lg font-semibold">StartupVerse</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/dashboard" className="w-full">
                <SidebarMenuButton isActive={isActive("/dashboard")}>
                  <Home />
                  <span>Discover Projects</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>For Startups</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/dashboard/host-project" className="w-full">
                <SidebarMenuButton isActive={isActive("/dashboard/host-project")}>
                  <PlusCircle />
                  <span>Host a Project</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/my-projects" className="w-full">
                <SidebarMenuButton isActive={isActive("/dashboard/my-projects")}>
                  <FolderKanban />
                  <span>My Projects</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <Link href="/dashboard/applications" className="w-full">
                <SidebarMenuButton isActive={isActive("/dashboard/applications")}>
                  <Briefcase />
                  <span>Applications</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>For Applicants</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/dashboard/my-applications" className="w-full">
                <SidebarMenuButton isActive={isActive("/dashboard/my-applications")}>
                  <Users />
                  <span>My Applications</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/saved-projects" className="w-full">
                <SidebarMenuButton isActive={isActive("/dashboard/saved-projects")}>
                  <Heart />
                  <span>Saved Projects</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3">
            <Avatar>
                <AvatarImage src={user.avatarUrl} alt={user.name}/>
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="text-sm font-semibold">{user.name}</span>
                <span className="text-xs text-muted-foreground">{user.email}</span>
            </div>
        </div>
        <Link href="/" className="w-full">
            <SidebarMenuButton>
                <LogOut />
                <span>Logout</span>
            </SidebarMenuButton>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
