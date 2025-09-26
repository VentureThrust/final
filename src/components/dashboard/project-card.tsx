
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
import type { Project } from "@/context/app-context";
import { useAppContext } from "@/context/app-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { toast } = useToast();
  const { addApplication, savedProjects, toggleSaveProject } = useAppContext();
  const isSaved = savedProjects.some(p => p.id === project.id);

  const handleApply = () => {
    addApplication({ ...project, status: 'Pending' });
    toast({
      title: "Application Sent!",
      description: `You have successfully applied to "${project.title}".`,
    });
  };
  
  const handleSave = () => {
    toggleSaveProject(project);
    toast({
        title: isSaved ? "Project Unsaved" : "Project Saved!",
        description: isSaved ? `"${project.title}" was removed from your saved projects.` : `"${project.title}" was added to your saved projects.`
    });
  }

  const incentives = Array.isArray(project.incentives) ? project.incentives : [project.incentives];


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
                    <span className="capitalize">{incentive}</span>
                </div>
            ))}
        </div>
        <div className="flex w-full items-center justify-between">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Apply Now</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Apply to {project.title}</DialogTitle>
                <DialogDescription>
                  Send a message to {project.company} along with your application.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="message-card">Your message</Label>
                  <Textarea
                    id="message-card"
                    placeholder="Introduce yourself and explain why you're a good fit..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleApply}>Send Application</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="ghost" size="icon" onClick={handleSave}>
            <Heart className={cn("h-5 w-5", isSaved && "fill-red-500 text-red-500")} />
            <span className="sr-only">Save project</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
