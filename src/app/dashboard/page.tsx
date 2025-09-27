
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
  const [teamSizeFilter, setTeamSizeFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const industries = useMemo(() => {
    if (!isClient) return [];
    return ["all", ...new Set(projects.map((p) => p.industry))];
  }, [projects, isClient]);

  const locations = useMemo(() => {
    if (!isClient) return [];
    return ["all", ...new Set(projects.map((p) => p.location))];
  }, [projects, isClient]);

  const teamSizes = useMemo(() => {
    if (!isClient) return [];
    return ["all", ...new Set(projects.map((p) => p.teamSize.toString()))].sort();
  }, [projects, isClient]);

  const stages = useMemo(() => {
    if (!isClient) return [];
    return ["all", ...new Set(projects.map((p) => p.stage))];
  }, [projects, isClient]);


  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
        const matchesSearch =
            project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
        
        const matchesIndustry = industryFilter === 'all' || project.industry === industryFilter;
        const matchesLocation = locationFilter === 'all' || project.location === locationFilter;
        const matchesTeamSize = teamSizeFilter === 'all' || project.teamSize.toString() === teamSizeFilter;
        const matchesStage = stageFilter === 'all' || project.stage === stageFilter;

        return matchesSearch && matchesIndustry && matchesLocation && matchesTeamSize && matchesStage;
    });
  }, [projects, searchTerm, industryFilter, locationFilter, teamSizeFilter, stageFilter]);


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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <div className="relative md:col-span-2 lg:col-span-3 xl:col-span-2">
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
        <Select value={stageFilter} onValueChange={setStageFilter} disabled={!isClient || stages.length === 0}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by stage" />
          </SelectTrigger>
          <SelectContent>
            {stages.map((stage) => (
              <SelectItem key={stage} value={stage}>
                {stage === 'all' ? 'All Stages' : stage}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={teamSizeFilter} onValueChange={setTeamSizeFilter} disabled={!isClient || teamSizes.length === 0}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by team size" />
          </SelectTrigger>
          <SelectContent>
            {teamSizes.map((size) => (
              <SelectItem key={size} value={size}>
                {size === 'all' ? 'Any Team Size' : `${size} members`}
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
        <div className="grid grid-cols-responsive-cards gap-6">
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
