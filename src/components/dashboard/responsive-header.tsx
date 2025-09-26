
'use client';

import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAppContext } from "@/context/app-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, User } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const getInitials = (name: string) => {
    if (!name) return "";
    return name
    .split(" ")
    .map((n) => n[0])
    .join("");
};

export function ResponsiveHeader() {
    const { profile } = useAppContext();
    const isMobile = useIsMobile();

    if (!isMobile) {
        return null;
    }

    return (
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background px-4 sm:px-6 lg:px-8">
           <SidebarTrigger />
           <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button>
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={profile.avatarUrl} alt={profile.name}/>
                            <AvatarFallback>{getInitials(profile.name)}</AvatarFallback>
                        </Avatar>
                        <span className="sr-only">Open user menu</span>
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                        <div className="flex flex-col">
                            <span>{profile.name}</span>
                            <span className="text-xs font-normal text-muted-foreground">{profile.email}</span>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard/profile" className="flex items-center cursor-pointer">
                            <User className="mr-2 h-4 w-4"/>
                            Profile
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                     <DropdownMenuItem asChild>
                        <Link href="/" className="flex items-center cursor-pointer">
                            <LogOut className="mr-2 h-4 w-4"/>
                            Logout
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
           </DropdownMenu>
        </header>
    )

}
