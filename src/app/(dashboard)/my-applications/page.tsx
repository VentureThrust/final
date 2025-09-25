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
import { myApplications } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import Image from "next/image";

export default function MyApplicationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="My Applications"
        description="Track the status of your applications to startup projects."
      />
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myApplications.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                        <Image src={project.logoUrl} alt={project.company} width={32} height={32} className="rounded-md"/>
                        <div className="flex flex-col">
                           <span>{project.title}</span>
                           <span className="text-xs text-muted-foreground">{project.company}</span>
                        </div>
                    </div>
                </TableCell>
                <TableCell>
                  <Badge variant={project.status === 'Accepted' ? 'default' : 'secondary'}>{project.status}</Badge>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                            View Project <ArrowUpRight className="ml-2 h-4 w-4"/>
                        </Button>
                         <Button variant="outline" size="sm">
                            <MessageSquare className="mr-2 h-4 w-4"/>
                            Message
                        </Button>
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
