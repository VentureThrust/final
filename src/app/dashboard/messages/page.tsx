
'use client';

import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/dashboard/page-header';
import { useAppContext } from '@/context/app-context';
import type { Conversation } from '@/context/app-context';
import { ChatList } from '@/components/dashboard/chat/chat-list';
import { ChatView } from '@/components/dashboard/chat/chat-view';
import { useSearchParams } from 'next/navigation';

export default function MessagesPage() {
  const { conversations, people } = useAppContext();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const searchParams = useSearchParams();
  const selectedId = searchParams.get('selected');

  useEffect(() => {
    if (selectedId) {
      const convo = conversations.find(c => c.id === selectedId);
      if (convo) {
        setSelectedConversation(convo);
      }
    }
  }, [selectedId, conversations]);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <PageHeader
        title="Messages"
        description="Communicate with applicants for your projects."
      />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8 overflow-hidden">
        <div className="md:col-span-1 lg:col-span-1 h-full overflow-y-auto rounded-lg border">
          {conversations.length > 0 ? (
            <ChatList
              conversations={conversations}
              selectedConversation={selectedConversation}
              onSelectConversation={setSelectedConversation}
            />
          ) : (
             <div className="flex h-full items-center justify-center p-4 text-center">
                <div>
                    <h3 className="text-md font-semibold">No Messages</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                        You have no conversations yet.
                    </p>
                </div>
            </div>
          )}
        </div>
        <div className="md:col-span-2 lg:col-span-3 h-full">
            <ChatView conversation={selectedConversation} />
        </div>
      </div>
    </div>
  );
}
