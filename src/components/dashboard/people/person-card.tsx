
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, UserPlus, Check, Clock } from "lucide-react";
import type { UserProfile } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { useAppContext } from "@/context/app-context";
import { useRouter } from "next/navigation";

interface PersonCardProps {
    person: UserProfile;
    isConnection?: boolean;
}

const getInitials = (name: string) => {
    if (!name) return "";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
};

export function PersonCard({ person, isConnection = false }: PersonCardProps) {
    const { toast } = useToast();
    const { addPendingConnection, connections, pendingConnections, startOrSelectConversation } = useAppContext();
    const router = useRouter();

    const alreadyConnected = isConnection || connections.some(c => c.email === person.email);
    const requestPending = pendingConnections.some(c => c.email === person.email);

    const handleConnect = () => {
        addPendingConnection(person);
        toast({
            title: "Connection Request Sent!",
            description: `Your connection request to ${person.name} has been sent.`
        });
    }

    const handleMessage = () => {
        const conversationId = startOrSelectConversation(person);
        router.push(`/dashboard/messages?selected=${conversationId}`);
    }

    const getButtonState = () => {
        if (alreadyConnected) {
            return {
                text: 'Connected',
                icon: <Check className="mr-2 h-4 w-4" />,
                disabled: true
            };
        }
        if (requestPending) {
            return {
                text: 'Request Sent',
                icon: <Clock className="mr-2 h-4 w-4" />,
                disabled: true
            };
        }
        return {
            text: 'Connect',
            icon: <UserPlus className="mr-2 h-4 w-4" />,
            disabled: false
        };
    }

    const buttonState = getButtonState();

    return (
        <Card className="flex flex-col h-full">
            <CardHeader className="flex-row items-center gap-4">
                <Avatar className="h-12 w-12">
                    <AvatarImage src={person.avatarUrl} alt={person.name} />
                    <AvatarFallback>{getInitials(person.name)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="font-headline text-lg">{person.name}</CardTitle>
                    <CardDescription>{person.startup}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-3">
                    {person.bio}
                </p>
                <div className="flex flex-wrap gap-1">
                    {person.skills.split(',').slice(0, 4).map((skill) => (
                        <Badge key={skill} variant="secondary">
                            {skill.trim()}
                        </Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
                <Button 
                    onClick={handleConnect}
                    disabled={buttonState.disabled}
                >
                    {buttonState.icon}
                    {buttonState.text}
                </Button>
                <Button variant="outline" size="icon" onClick={handleMessage}>
                    <MessageSquare className="h-5 w-5" />
                    <span className="sr-only">Message</span>
                </Button>
            </CardFooter>
        </Card>
    )
}
