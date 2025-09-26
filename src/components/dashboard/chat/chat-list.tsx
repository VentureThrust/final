
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { Conversation } from '@/context/app-context';

interface ChatListProps {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  onSelectConversation: (conversation: Conversation) => void;
}

export function ChatList({
  conversations,
  selectedConversation,
  onSelectConversation,
}: ChatListProps) {
  return (
    <div className="flex flex-col">
      {conversations.map((convo) => {
        const lastMessage = convo.messages[convo.messages.length - 1];
        return (
          <button
            key={convo.id}
            onClick={() => onSelectConversation(convo)}
            className={cn(
              'flex items-start gap-3 p-4 text-left hover:bg-muted/50 transition-colors border-b',
              selectedConversation?.id === convo.id && 'bg-muted'
            )}
          >
            <Avatar className="h-10 w-10">
              <AvatarImage src={convo.applicantAvatar} alt={convo.applicantName} />
              <AvatarFallback>{convo.applicantName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center justify-between">
                <p className="font-semibold truncate">{convo.applicantName}</p>
                <p className="text-xs text-muted-foreground">{lastMessage?.timestamp}</p>
              </div>
              <p className="text-xs text-muted-foreground truncate font-medium">{convo.projectName}</p>
              <p className="text-sm text-muted-foreground truncate mt-1">
                {lastMessage?.text}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
