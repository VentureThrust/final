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
import { MoreHorizontal, ArrowUpRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const applicants = [
    {
        name: 'John Smith',
        avatar: 'https://picsum.photos/seed/applicant1/40/40',
        project: 'AI-Powered Personal Finance Advisor',
        status: 'New'
    },
    {
        name: 'Emily White',
        avatar: 'https://picsum.photos/seed/applicant2/40/40',
        project: 'Sustainable Packaging Marketplace',
        status: 'In Review'
    },
    {
        name: 'David Chen',
        avatar: 'https://picsum.photos/seed/applicant3/40/40',
        project: 'AI-Powered Personal Finance Advisor',
        status: 'Contacted'
    }
]

export default function ApplicationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Applications Received"
        description="Review and manage applications for your projects."
      />
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Applicant</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applicants.map((applicant) => (
              <TableRow key={applicant.name}>
                <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={applicant.avatar} alt={applicant.name}/>
                            <AvatarFallback>{applicant.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{applicant.name}</span>
                    </div>
                </TableCell>
                <TableCell>{applicant.project}</TableCell>
                <TableCell>
                  <Badge variant={applicant.status === 'New' ? 'default' : 'secondary'}>{applicant.status}</Badge>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                            View Profile <ArrowUpRight className="ml-2 h-4 w-4"/>
                        </Button>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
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
