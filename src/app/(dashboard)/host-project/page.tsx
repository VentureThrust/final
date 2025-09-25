import { HostProjectForm } from "@/components/dashboard/host-project-form";
import { PageHeader } from "@/components/dashboard/page-header";

export default function HostProjectPage() {
    return (
        <div className="space-y-8 max-w-3xl">
            <PageHeader
                title="Host a New Project"
                description="Fill in the details below to list your project on StartupVerse."
            />
            <HostProjectForm />
        </div>
    );
}
