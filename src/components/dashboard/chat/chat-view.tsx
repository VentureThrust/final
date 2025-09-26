
'use client';

import { useAppContext } from '@/context/app-context';
import type { Conversation } from '@/context/app-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FormEvent } from 'react';
import { useState, useRef, useEffect } from 'react';

interface ChatViewProps {
  conversation: Conversation | null;
}

export function ChatView({ conversation }: ChatViewProps) {
  const { profile, addMessage } = useAppContext();
  const [inputValue, setInputValue] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        setTimeout(() => {
            const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
            if(viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }, 100);
    }
  }, [conversation?.messages]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputValue.trim() || !conversation) return;
    addMessage(conversation.id, inputValue);
    setInputValue('');
  };

  if (!conversation) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border bg-card text-card-foreground">
        <div className="text-center">
          <p className="text-lg font-medium">Select a conversation</p>
          <p className="text-sm text-muted-foreground">
            Choose a contact from the left to start chatting.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full rounded-lg border bg-card text-card-foreground">
      <div className="flex items-center gap-3 p-4 border-b">
        <Avatar className="h-10 w-10">
          <AvatarImage src={conversation.applicantAvatar} alt={conversation.applicantName} />
          <AvatarFallback>{conversation.applicantName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold">{conversation.applicantName}</p>
          <p className="text-sm text-muted-foreground">
            Regarding: {conversation.projectName}
          </p>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {conversation.messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-end gap-2',
                message.sender === 'me' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'them' && (
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={conversation.applicantAvatar}
                    alt={conversation.applicantName}
                  />
                  <AvatarFallback>{conversation.applicantName.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-3 py-2 text-sm',
                  message.sender === 'me'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p>{message.text}</p>
                <p className={cn("text-xs mt-1", message.sender === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground/70')}>{message.timestamp}</p>
              </div>
               {message.sender === 'me' && (
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={profile.avatarUrl}
                    alt={profile.name}
                  />
                  <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={handleSubmit} className="relative">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            className="pr-12"
          />
          <Button
            type="submit"
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
