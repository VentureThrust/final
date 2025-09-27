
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
  SidebarToggleButton,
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
  UserPlus,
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
      .join("")
      .toUpperCase();
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Link href="/dashboard/profile" className="w-full">
            <div className={cn(
              "flex items-center gap-3 p-2 rounded-lg hover:bg-sidebar-accent transition-colors duration-200",
              state === 'collapsed' && "justify-center"
            )}>
              <Avatar className={cn("flex-shrink-0", state === 'collapsed' ? "h-8 w-8" : "h-9 w-9")}>
                <AvatarImage src={profile.avatarUrl} alt={profile.name} />
                <AvatarFallback className="text-xs bg-primary/10">
                  {getInitials(profile.name)}
                </AvatarFallback>
              </Avatar>
              <div className={cn(
                "flex flex-col overflow-hidden transition-all duration-300 flex-1 min-w-0",
                state === 'collapsed' && "w-0 opacity-0"
              )}>
                <span className="text-sm font-medium truncate">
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
          className="max-w-[200px] border shadow-sm"
        >
          <div className="flex flex-col text-left p-1">
            <span className="font-medium truncate">{profile.name}</span>
            <span className="text-xs text-muted-foreground truncate">
              {profile.email}
            </span>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function SidebarNav() {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const { state } = useSidebar();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const isActive = (path: string) => pathname === path;

  // Define navigation items
  const mainMenuItems = [
    { href: "/dashboard", icon: Home, label: "Discover" }
  ];

  const startupMenuItems = [
    { href: "/dashboard/host-project", icon: PlusCircle, label: "Host a Project" },
    { href: "/dashboard/my-projects", icon: FolderKanban, label: "My Projects" },
    { href: "/dashboard/applications", icon: Briefcase, label: "Applications" },
    { href: "/dashboard/messages", icon: Mail, label: "Messages" }
  ];

  const applicantMenuItems = [
    { href: "/dashboard/my-applications", icon: Users, label: "My Applications" },
    { href: "/dashboard/saved-projects", icon: Heart, label: "Saved Projects" },
    { href: "/dashboard/connections", icon: UserPlus, label: "Connections" }
  ];

  const renderMenuItems = (items: typeof mainMenuItems) => (
    items.map((item) => (
      <SidebarMenuItem key={item.href}>
        <Link href={item.href} className="w-full">
          <SidebarMenuButton
            tooltip={item.label}
            isActive={isActive(item.href)}
            className="hover:bg-sidebar-accent/50 transition-colors duration-200"
          >
            <item.icon className="flex-shrink-0 h-5 w-5" />
            <span className={cn(
              'transition-all duration-300 truncate font-medium',
              state === 'collapsed' && 'w-0 opacity-0'
            )}>
              {item.label}
            </span>
          </SidebarMenuButton>
        </Link>
      </SidebarMenuItem>
    ))
  );

  return (
    <Sidebar className="fixed top-0 left-0 h-screen border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-40">
      <SidebarHeader className="border-b p-4">
        <Link 
          href="/dashboard" 
          className={cn(
            "flex items-center gap-2 min-h-[40px] transition-all duration-300",
            state === 'collapsed' && "justify-center"
          )}
        >
          <Rocket className="h-6 w-6 text-primary flex-shrink-0" />
          <h1 className={cn(
            "font-headline text-lg font-semibold transition-all duration-300 truncate",
            state === 'collapsed' && 'w-0 opacity-0'
          )}>
            StartupVerse
          </h1>
        </Link>
      </SidebarHeader>
      
      <SidebarContent className="flex-1 overflow-hidden hover:overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
        <div className="space-y-6 py-4">
          <SidebarGroup className="px-3">
            <SidebarGroupLabel className={cn(
              "text-xs font-semibold text-muted-foreground mb-2 px-3 transition-all duration-300",
              state === 'collapsed' && 'text-center px-1'
            )}>
              {state === 'collapsed' ? '•' : 'Menu'}
            </SidebarGroupLabel>
            <SidebarMenu>
              {renderMenuItems(mainMenuItems)}
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup className="px-3">
            <SidebarGroupLabel className={cn(
              "text-xs font-semibold text-muted-foreground mb-2 px-3 transition-all duration-300",
              state === 'collapsed' && 'text-center px-1'
            )}>
              {state === 'collapsed' ? '•' : 'For Startups'}
            </SidebarGroupLabel>
            <SidebarMenu>
              {renderMenuItems(startupMenuItems)}
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup className="px-3">
            <SidebarGroupLabel className={cn(
              "text-xs font-semibold text-muted-foreground mb-2 px-3 transition-all duration-300",
              state === 'collapsed' && 'text-center px-1'
            )}>
              {state === 'collapsed' ? '•' : 'For Applicants'}
            </SidebarGroupLabel>
            <SidebarMenu>
              {renderMenuItems(applicantMenuItems)}
            </SidebarMenu>
          </SidebarGroup>
        </div>
      </SidebarContent>
      
      <SidebarFooter className="border-t p-4 space-y-2">
        {isClient && <ProfileLink />}
        
        <div className={cn("flex items-center", state === 'collapsed' ? "justify-center" : "justify-between")}>
          <Link href="/" className={cn(state === 'collapsed' && "w-full")}>
            <SidebarMenuButton 
              tooltip="Logout"
              className="hover:bg-destructive/10 hover:text-destructive transition-colors duration-200"
            >
              <LogOut className="flex-shrink-0 h-5 w-5" />
              <span className={cn(
                'transition-all duration-300 truncate font-medium',
                state === 'collapsed' && 'w-0 opacity-0'
              )}>
                Logout
              </span>
            </SidebarMenuButton>
          </Link>
          <div className={cn("transition-all duration-300", state === 'collapsed' && 'w-0 opacity-0 hidden')}>
            <SidebarToggleButton />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
