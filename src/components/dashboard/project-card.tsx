'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Briefcase, Heart, MapPin, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

type Project = {
  id: string;
  title: string;
  company: string;
  logoUrl: string;
  description: string;
  skills: string[];
  incentives: string;
  location: string;
  industry: string;
};

interface ProjectCardProps {
  project: Project;
  isSaved?: boolean;
}

export function ProjectCard({ project, isSaved = false }: ProjectCardProps) {
  const incentives = project.incentives.split(',').map(s => s.trim());
  const { toast } = useToast();

  const handleApply = () => {
    toast({
      title: "Application Sent!",
      description: `You have successfully applied to "${project.title}".`,
    });
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-start gap-4">
        <Image
          src={project.logoUrl}
          alt={`${project.company} logo`}
          width={48}
          height={48}
          className="rounded-lg"
          data-ai-hint="logo"
        />
        <div>
            <Link href={`/dashboard/project/${project.id}`} className="hover:underline">
              <CardTitle className="font-headline text-lg">{project.title}</CardTitle>
            </Link>
          <CardDescription>{project.company}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {project.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />
                <span>{project.industry}</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        <div className="flex flex-wrap gap-2">
            {incentives.map(incentive => (
                <div key={incentive} className="flex items-center gap-1.5 text-xs text-accent-foreground/80 bg-accent/20 rounded-full px-2 py-1">
                    <CheckCircle className="h-3 w-3 text-accent" />
                    <span>{incentive}</span>
                </div>
            ))}
        </div>
        <div className="flex w-full items-center justify-between">
          <Button onClick={handleApply}>Apply Now</Button>
          <Button variant="ghost" size="icon">
            <Heart className={cn("h-5 w-5", isSaved && "fill-red-500 text-red-500")} />
            <span className="sr-only">Save project</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
