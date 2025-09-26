'use client';

import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useAppContext } from "@/context/app-context";

export default function ProjectDetailsPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { projects, addApplication } = useAppContext();
  const project = projects.find((p) => p.id === id);
  const { toast } = useToast();

  if (!project) {
    notFound();
  }

  const handleApply = () => {
    addApplication({ ...project, status: 'Pending' });
    toast({
      title: "Application Sent!",
      description: `You have successfully applied to "${project.title}".`,
    });
  };

  const incentives = project.incentives.split(',').map(s => s.trim());

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <PageHeader
          title={project.title}
          description={`Posted by ${project.company}`}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">About the Project</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{project.description}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Required Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <Image
                        src={project.logoUrl}
                        alt={`${project.company} logo`}
                        width={48}
                        height={48}
                        className="rounded-lg"
                        data-ai-hint="logo"
                    />
                    <div>
                        <CardTitle className="font-headline text-lg">{project.company}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="h-4 w-4" />
                        <span>{project.industry}</span>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                <CardTitle className="font-headline">Incentives</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                    {incentives.map(incentive => (
                        <div key={incentive} className="flex items-center gap-2 text-sm text-accent-foreground/90">
                            <CheckCircle className="h-4 w-4 text-accent" />
                            <span>{incentive}</span>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Button size="lg" className="w-full" onClick={handleApply}>Apply Now</Button>
        </div>
      </div>
    </div>
  );
}
