import { useState } from 'react'
import { mockConversations } from '../../data/conversations'
import { Conversation } from '../../types'
import ChatList from './ChatList'
import ChatView from './ChatView'

export default function Conversations() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showChat, setShowChat] = useState(false)

  const selected = conversations.find((c) => c.id === selectedId) ?? null

  function handleSelect(id: string) {
    setSelectedId(id)
    setShowChat(true)
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    )
  }

  function handleToggleBot(id: string) {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, botActive: !c.botActive } : c))
    )
  }

  function handleSendMessage(id: string, text: string) {
    const newMsg = {
      id: `m${Date.now()}`,
      content: text,
      timestamp: new Date().toISOString(),
      sender: 'agent' as const,
    }
    setConversations((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, messages: [...c.messages, newMsg], lastMessage: text, lastMessageTime: newMsg.timestamp }
          : c
      )
    )
  }

  return (
    <div className="flex h-full overflow-hidden pb-14 md:pb-0">
      {/* Chat list — always visible on desktop, hidden on mobile when chat open */}
      <div className={`${showChat ? 'hidden md:flex' : 'flex'} flex-col w-full md:w-80 border-r border-white/8 flex-shrink-0`}>
        <ChatList
          conversations={conversations}
          selectedId={selectedId}
          onSelect={handleSelect}
        />
      </div>

      {/* Chat view — hidden on mobile until chat selected */}
      <div className={`${showChat ? 'flex' : 'hidden md:flex'} flex-col flex-1 min-w-0`}>
        {selected ? (
          <ChatView
            conversation={selected}
            onToggleBot={() => handleToggleBot(selected.id)}
            onSend={(text) => handleSendMessage(selected.id, text)}
            onBack={() => setShowChat(false)}
          />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-white/20 gap-3">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      <p className="text-sm">Seleccioná una conversación</p>
    </div>
  )
}
