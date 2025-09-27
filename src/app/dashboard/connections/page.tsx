
'use client';

import { PageHeader } from "@/components/dashboard/page-header";
import { PersonCard } from "@/components/dashboard/people/person-card";
import { useAppContext } from "@/context/app-context";

export default function ConnectionsPage() {
    const { connections } = useAppContext();
    
    return (
        <div className="space-y-8">
            <PageHeader
                title="My Connections"
                description="Manage and connect with your professional network."
            />
            {connections.length > 0 ? (
                <div className="grid grid-cols-responsive-cards gap-6">
                    {connections.map(person => (
                        <PersonCard key={person.email} person={person} isConnection={true}/>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
                    <h3 className="text-lg font-semibold">No Connections Yet</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                        You haven't made any connections. Start networking from the "People" tab.
                    </p>
                </div>
            )}
        </div>
    )
}
