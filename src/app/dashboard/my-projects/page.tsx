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
import { MoreHorizontal } from "lucide-react";
import { useAppContext } from "@/context/app-context";

export default function MyProjectsPage() {
  const { projects } = useAppContext();
  // For this example, we'll just show all projects as "my projects" for simplicity.
  // In a real app, this would be filtered by the current user's ID.
  const myProjects = projects.slice(0, 3);

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Projects"
        description="Manage your hosted projects and view their status."
      />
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
                <TableCell>{Math.floor(Math.random() * 20)}</TableCell>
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
    </div>
  );
}
