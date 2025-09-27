
"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ListFilter, Search } from "lucide-react";
import { ProjectCard } from "@/components/dashboard/project-card";
import { useAppContext } from "@/context/app-context";
import { useEffect, useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PersonCard } from "@/components/dashboard/people/person-card";
import { Input } from "@/components/ui/input";

const categories = [
  "AI",
  "Creativity",
  "Cyber Security",
  "E-Commerce",
  "Education",
  "Finance",
  "Fitness",
  "Food",
  "Gaming",
  "Healthcare",
  "Legal",
  "Marketplace",
  "FinTech",
  "EdTech",
  "HealthTech",
  "Tech"
].sort();

export default function DashboardPage() {
  const { projects, people } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [industryFilter, setIndustryFilter] = useState<string[]>([]);
  const [locationFilter, setLocationFilter] = useState("all");
  const [teamSizeFilter, setTeamSizeFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const locations = useMemo(() => {
    if (!isClient) return [];
    return ["all", ...Array.from(new Set(projects.map((p) => p.location)))];
  }, [projects, isClient]);

  const teamSizes = useMemo(() => {
    if (!isClient) return [];
    return ["all", ...Array.from(new Set(projects.map((p) => p.teamSize.toString())))].sort();
  }, [projects, isClient]);

  const stages = useMemo(() => {
    if (!isClient) return [];
    return ["all", ...Array.from(new Set(projects.map((p) => p.stage)))];
  }, [projects, isClient]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.skills.some((skill) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesIndustry =
        industryFilter.length === 0 || industryFilter.includes(project.industry);
      const matchesLocation =
        locationFilter === "all" || project.location === locationFilter;
      const matchesTeamSize =
        teamSizeFilter === "all" ||
        project.teamSize.toString() === teamSizeFilter;
      const matchesStage = stageFilter === "all" || project.stage === stageFilter;

      return (
        matchesSearch &&
        matchesIndustry &&
        matchesLocation &&
        matchesTeamSize &&
        matchesStage
      );
    });
  }, [
    projects,
    searchTerm,
    industryFilter,
    locationFilter,
    teamSizeFilter,
    stageFilter,
  ]);
  
  const filteredPeople = useMemo(() => {
    // For now, people search is simple. It can be expanded later.
    return people.filter(person => 
        person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.skills.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [people, searchTerm]);


  const handleCategoryChange = (category: string) => {
    setIndustryFilter((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };
  
  const clearCategoryFilter = () => {
    setIndustryFilter([]);
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="all-projects">
        <TabsList className="bg-transparent border-b rounded-none p-0 h-auto">
            <TabsTrigger value="for-you" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Projects for you</TabsTrigger>
            <TabsTrigger value="all-projects" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">All projects</TabsTrigger>
            <TabsTrigger value="people" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">People</TabsTrigger>
        </TabsList>
        <TabsContent value="all-projects" className="mt-6">
          <>
            <div className="flex flex-wrap items-center gap-2 mb-4">
                <Button variant="outline" size="sm" className="hidden md:inline-flex"><ListFilter className="mr-2 h-4 w-4"/> AI Rating</Button>
                <Select>
                    <SelectTrigger className="w-auto h-9 text-xs" >
                        <SelectValue placeholder="My Projects/Bookmarks" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="my-projects">My Projects</SelectItem>
                        <SelectItem value="bookmarks">Bookmarks</SelectItem>
                    </SelectContent>
                </Select>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" size="sm" className="h-9 text-xs">Category {industryFilter.length > 0 && `(${industryFilter.length})`}</Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80" position="popper">
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <h4 className="font-medium leading-none">Filter by Categories</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {categories.map(category => (
                                    <div key={category} className="flex items-center space-x-2">
                                        <Checkbox 
                                            id={category} 
                                            checked={industryFilter.includes(category)}
                                            onCheckedChange={() => handleCategoryChange(category)}
                                        />
                                        <label
                                            htmlFor={category}
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        >
                                            {category}
                                        </label>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-4">
                                <Button variant="ghost" size="sm" onClick={clearCategoryFilter}>Clear all</Button>
                                <Button size="sm"><Search className="mr-2 h-4 w-4" />Search Projects</Button>
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>
                 <Select value={locationFilter} onValueChange={setLocationFilter} disabled={!isClient}>
                  <SelectTrigger className="w-auto h-9 text-xs">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location === 'all' ? 'All Locations' : location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={teamSizeFilter} onValueChange={setTeamSizeFilter} disabled={!isClient}>
                  <SelectTrigger className="w-auto h-9 text-xs">
                    <SelectValue placeholder="Team Size" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    {teamSizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size === 'all' ? 'Any Team Size' : `${size} members`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={stageFilter} onValueChange={setStageFilter} disabled={!isClient}>
                  <SelectTrigger className="w-auto h-9 text-xs">
                    <SelectValue placeholder="Stage" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    {stages.map((stage) => (
                      <SelectItem key={stage} value={stage}>
                        {stage === 'all' ? 'All Stages' : stage}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
            </div>
             {industryFilter.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {industryFilter.map(filter => (
                        <Badge key={filter} variant="secondary" className="pl-2">
                           {filter}
                           <button onClick={() => handleCategoryChange(filter)} className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20">
                             <span className="sr-only">Remove {filter} filter</span>
                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                              </svg>
                           </button>
                        </Badge>
                    ))}
                </div>
            )}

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
                        Your search and filter combination yielded no results. Try something else!
                    </p>
                </div>
            )}
            </>
        </TabsContent>
         <TabsContent value="for-you" className="mt-6">
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
                <h3 className="text-lg font-semibold">Coming Soon</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                    Personalized project recommendations will be available here.
                </p>
            </div>
        </TabsContent>
         <TabsContent value="people" className="mt-6">
           <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by name, skill, or role..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-responsive-cards gap-6">
                {filteredPeople.map(person => (
                  <PersonCard key={person.email} person={person} />
                ))}
              </div>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
