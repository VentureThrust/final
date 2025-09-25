import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/dashboard/page-header";
import { PlusCircle, Search } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/placeholder-data";
import { ProjectCard } from "@/components/dashboard/project-card";

export default function DashboardPage() {
  const industries = [...new Set(projects.map(p => p.industry))];
  const locations = [...new Set(projects.map(p => p.location))];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Discover Projects"
        description="Browse and find your next big opportunity."
      >
        <Link href="/dashboard/host-project">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Host a Project
          </Button>
        </Link>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by title, company, or skills..." className="pl-9"/>
        </div>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Filter by industry" />
          </SelectTrigger>
          <SelectContent>
            {industries.map(industry => (
              <SelectItem key={industry} value={industry}>{industry}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Filter by location" />
          </SelectTrigger>
          <SelectContent>
            {locations.map(location => (
              <SelectItem key={location} value={location}>{location}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
