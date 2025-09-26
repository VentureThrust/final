"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { ProjectCard } from "@/components/dashboard/project-card";
import { useAppContext } from "@/context/app-context";

export default function SavedProjectsPage() {
  const { savedProjects } = useAppContext();
  return (
    <div className="space-y-8">
      <PageHeader
        title="Saved Projects"
        description="Your bookmarked projects for future reference."
      />
      {savedProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {savedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-lg font-semibold">No saved projects</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            You haven't saved any projects yet. Start discovering!
          </p>
        </div>
      )}
    </div>
  );
}
