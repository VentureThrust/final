"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { useAppContext } from "@/context/app-context";
import Link from "next/link";

export default function MyProjectsPage() {
  const { projects } = useAppContext();
  // In a real app, this would be filtered by the current user's ID.
  // For this prototype, we'll just show all projects as "my projects".
  const myProjects = projects; 

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Projects"
        description="Manage your hosted projects and view their status."
      />
      {myProjects.length > 0 ? (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Applicants</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.title}</TableCell>
                  <TableCell>
                    <Badge>Live</Badge>
                  </TableCell>
                  <TableCell>0</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
            <h3 className="text-lg font-semibold">No Projects Hosted</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                You haven't hosted any projects yet.
            </p>
            <Link href="/dashboard/host-project" className="mt-4">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Host Your First Project
              </Button>
            </Link>
        </div>
      )}
    </div>
  );
}
