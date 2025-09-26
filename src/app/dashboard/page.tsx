
"use client";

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
import { ProjectCard } from "@/components/dashboard/project-card";
import { useAppContext } from "@/context/app-context";
import { useEffect, useMemo, useState } from "react";

export default function DashboardPage() {
  const { projects } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const industries = useMemo(() => {
    if (projects.length === 0) return [];
    return ["all", ...new Set(projects.map((p) => p.industry))];
  }, [projects]);
  const locations = useMemo(() => {
    if (projects.length === 0) return [];
    return ["all", ...new Set(projects.map((p) => p.location))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
        const matchesSearch =
            project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
        
        const matchesIndustry = industryFilter === 'all' || project.industry === industryFilter;
        const matchesLocation = locationFilter === 'all' || project.location === locationFilter;

        return matchesSearch && matchesIndustry && matchesLocation;
    });
  }, [projects, searchTerm, industryFilter, locationFilter]);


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
          <Input 
            placeholder="Search by title, company, or skills..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={industryFilter} onValueChange={setIndustryFilter} disabled={!isClient || industries.length === 0}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by industry" />
          </SelectTrigger>
          <SelectContent>
            {industries.map((industry) => (
              <SelectItem key={industry} value={industry}>
                {industry === 'all' ? 'All Industries' : industry}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={locationFilter} onValueChange={setLocationFilter} disabled={!isClient || locations.length === 0}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by location" />
          </SelectTrigger>
          <SelectContent>
            {locations.map((location) => (
              <SelectItem key={location} value={location}>
                {location === 'all' ? 'All Locations' : location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {!isClient ? (
         <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
            <h3 className="text-lg font-semibold">Loading Projects...</h3>
        </div>
      ) : filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
            <h3 className="text-lg font-semibold">No Projects Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                There are no projects listed yet. Be the first to host one!
            </p>
        </div>
      )}
    </div>
  );
}
