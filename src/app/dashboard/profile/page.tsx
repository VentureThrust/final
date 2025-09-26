
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppContext } from "@/context/app-context";
import { Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ProfilePage() {
    const { profile } = useAppContext();
    const router = useRouter();

    if (!profile.name) {
      // In a real app, you might have a loading state
      // or redirect if the profile is truly empty after fetching.
      return <div>Loading profile...</div>
    }
    
    const getInitials = (name: string) => {
        if (!name) return "";
        return name.split(' ').map(n => n[0]).join('');
    }

    return (
        <div className="space-y-8">
            <PageHeader
                title="My Profile"
                description="View and manage your personal and professional information."
            >
                <Button variant="outline" onClick={() => router.push('/dashboard/profile/edit')}>
                    <Edit className="mr-2 h-4 w-4"/>
                    Edit Profile
                </Button>
            </PageHeader>
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                             <Avatar className="h-16 w-16">
                                <AvatarImage src={profile.avatarUrl} alt={profile.name}/>
                                <AvatarFallback>{getInitials(profile.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="font-headline text-2xl">{profile.name}</CardTitle>
                                <p className="text-sm text-muted-foreground">{profile.email}</p>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm text-muted-foreground">{profile.bio}</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">About My Startup</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div>
                             <h3 className="font-semibold text-primary">{profile.startup}</h3>
                             <p className="text-sm text-muted-foreground">{profile.startupDescription}</p>
                           </div>
                           <div>
                             <h3 className="font-semibold mt-4">Experience</h3>
                             <p className="text-sm text-muted-foreground">{profile.experience}</p>
                           </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Skills</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {profile.skills.split(',').map(skill => (
                                    <div key={skill} className="text-sm bg-secondary text-secondary-foreground rounded-full px-3 py-1">
                                        {skill.trim()}
                                    </div>

                                ))}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Looking For</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{profile.lookingFor}</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">College</span>
                                <span className="font-medium">{profile.college || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Companies</span>
                                <span className="font-medium">{profile.companies || 'N/A'}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
