'use client';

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
import { ArrowUpRight, MessageSquare, Send } from "lucide-react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { useAppContext } from "@/context/app-context";

export default function MyApplicationsPage() {
  const { toast } = useToast();
  const { myApplications } = useAppContext();

  const handleSendMessage = () => {
    toast({
      title: "Message Sent!",
      description: "Your message has been sent successfully.",
    });
  };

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
                    <Image
                      src={project.logoUrl}
                      alt={project.company}
                      width={32}
                      height={32}
                      className="rounded-md"
                    />
                    <div className="flex flex-col">
                      <span>{project.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {project.company}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      project.status === "Accepted" ? "default" : "secondary"
                    }
                  >
                    {project.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Link href={`/dashboard/project/${project.id}`}>
                      <Button variant="outline" size="sm">
                        View Project <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Message
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Message {project.company}</DialogTitle>
                          <DialogDescription>
                            Send a message regarding your application for the "{project.title}" project.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid w-full items-center gap-1.5">
                            <Label htmlFor="message">Your message</Label>
                            <div className="relative">
                               <Input
                                id="message"
                                placeholder="Type your message here..."
                                className="pr-10"
                               />
                               <Button size="icon" variant="ghost" className="absolute right-0 top-0 h-full" onClick={handleSendMessage}>
                                 <Send className="h-4 w-4"/>
                               </Button>
                            </div>
                          </div>
                        </div>
                        <DialogFooter>
                          {/* We can add close button if needed, but for now sending is the primary action */}
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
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
