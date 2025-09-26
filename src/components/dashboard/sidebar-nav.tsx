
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
  useSidebar,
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
  Users,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/context/app-context";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function ProfileLink() {
    const { profile } = useAppContext();
    const { state } = useSidebar();
    
    const getInitials = (name: string) => {
        if (!name) return "";
        return name
        .split(" ")
        .map((n) => n[0])
        .join("");
    };

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                <Link href="/dashboard/profile" className="w-full">
                  <div className={cn(
                      "flex items-center gap-3 p-2 rounded-md hover:bg-sidebar-accent",
                      state === 'collapsed' && "justify-center"
                    )}>
                    <Avatar className={cn(state === 'collapsed' && "h-8 w-8")}>
                      <AvatarImage src={profile.avatarUrl} alt={profile.name} />
                      <AvatarFallback>{getInitials(profile.name)}</AvatarFallback>
                    </Avatar>
                    <div className={cn(
                        "flex flex-col overflow-hidden transition-all duration-300",
                        state === 'collapsed' && "w-0 opacity-0"
                      )}>
                      <span className="text-sm font-semibold truncate">
                        {profile.name}
                      </span>
                      <span className="text-xs text-muted-foreground truncate">
                        {profile.email}
                      </span>
                    </div>
                  </div>
                </Link>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                align="center"
                hidden={state !== "collapsed"}
                className="w-auto"
              >
                <div className="flex flex-col text-left p-1">
                  <span className="font-semibold">{profile.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {profile.email}
                  </span>
                </div>
              </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}


export function SidebarNav() {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const { state } = useSidebar();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
          <Rocket className="h-6 w-6 text-primary" />
          <h1 className={cn("font-headline text-lg font-semibold transition-all duration-300", state === 'collapsed' && 'w-0 opacity-0')}>StartupVerse</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/dashboard" className="w-full">
                <SidebarMenuButton
                  tooltip="Discover Projects"
                  isActive={isActive("/dashboard")}
                >
                  <Home />
                  <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>Discover Projects</span>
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
                <SidebarMenuButton
                  tooltip="Host a Project"
                  isActive={isActive("/dashboard/host-project")}
                >
                  <PlusCircle />
                  <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>Host a Project</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/my-projects" className="w-full">
                <SidebarMenuButton
                  tooltip="My Projects"
                  isActive={isActive("/dashboard/my-projects")}
                >
                  <FolderKanban />
                  <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>My Projects</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/applications" className="w-full">
                <SidebarMenuButton
                  tooltip="Applications"
                  isActive={isActive("/dashboard/applications")}
                >
                  <Briefcase />
                  <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>Applications</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/messages" className="w-full">
                <SidebarMenuButton
                  tooltip="Messages"
                  isActive={isActive("/dashboard/messages")}
                >
                  <Mail />
                  <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>Messages</span>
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
                <SidebarMenuButton
                  tooltip="My Applications"
                  isActive={isActive("/dashboard/my-applications")}
                >
                  <Users />
                  <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>My Applications</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/saved-projects" className="w-full">
                <SidebarMenuButton
                  tooltip="Saved Projects"
                  isActive={isActive("/dashboard/saved-projects")}
                >
                  <Heart />
                  <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>Saved Projects</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        {isClient && <ProfileLink />}

        <Link href="/" className="w-full">
          <SidebarMenuButton tooltip="Logout">
            <LogOut />
            <span className={cn('transition-all duration-300', state === 'collapsed' && 'w-0 opacity-0')}>Logout</span>
          </SidebarMenuButton>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
