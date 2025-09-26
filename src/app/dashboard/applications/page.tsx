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

// This is now populated with dummy data for testing.
const applicants = [
  {
    name: 'Alice Johnson',
    avatar: 'https://picsum.photos/seed/alice/100/100',
    project: 'AI-Powered Personal Finance Advisor',
    status: 'New'
  },
  {
    name: 'Charlie Davis',
    avatar: 'https://picsum.photos/seed/charlie/100/100',
    project: 'AI-Powered Personal Finance Advisor',
    status: 'Viewed'
  },
  {
    name: 'Bob Williams',
    avatar: 'https://picsum.photos/seed/bob/100/100',
    project: 'Sustainable E-commerce Marketplace',
    status: 'New'
  }
]

export default function ApplicationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Applications Received"
        description="Review and manage applications for your projects."
      />
      {applicants.length > 0 ? (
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
      ) : (
         <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
            <h3 className="text-lg font-semibold">No Applications Received</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                You have not received any applications for your projects yet.
            </p>
        </div>
      )}
    </div>
  );
}
