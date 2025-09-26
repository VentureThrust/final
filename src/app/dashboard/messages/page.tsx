
'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/dashboard/page-header';
import { useAppContext } from '@/context/app-context';
import type { Conversation } from '@/context/app-context';
import { ChatList } from '@/components/dashboard/chat/chat-list';
import { ChatView } from '@/components/dashboard/chat/chat-view';

export default function MessagesPage() {
  const { conversations } = useAppContext();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    conversations[0] || null
  );

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <PageHeader
        title="Messages"
        description="Communicate with applicants for your projects."
      />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8 overflow-hidden">
        <div className="md:col-span-1 lg:col-span-1 h-full overflow-y-auto rounded-lg border">
          <ChatList
            conversations={conversations}
            selectedConversation={selectedConversation}
            onSelectConversation={setSelectedConversation}
          />
        </div>
        <div className="md:col-span-2 lg:col-span-3 h-full">
            <ChatView conversation={selectedConversation} />
        </div>
      </div>
    </div>
  );
}
