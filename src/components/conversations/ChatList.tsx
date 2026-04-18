import { useState } from 'react'
import { Conversation } from '../../types'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

interface ChatListProps {
  conversations: Conversation[]
  selectedId: string | null
  onSelect: (id: string) => void
}

function timeAgo(iso: string) {
  try {
    return formatDistanceToNow(new Date(iso), { addSuffix: false, locale: es })
  } catch {
    return ''
  }
}

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

export default function ChatList({ conversations, selectedId, onSelect }: ChatListProps) {
  const [search, setSearch] = useState('')

  const filtered = conversations.filter(
    (c) =>
      c.customerName.toLowerCase().includes(search.toLowerCase()) ||
      c.customerPhone.includes(search)
  )

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime()
  )

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 border-b border-white/8">
        <h1 className="text-white font-semibold text-base mb-3">Conversaciones</h1>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder-white/25 focus:outline-none focus:border-white/25 transition-colors"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {sorted.length === 0 ? (
          <p className="text-center text-white/25 text-sm py-10">Sin resultados</p>
        ) : (
          sorted.map((conv) => (
            <button
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={`w-full flex items-start gap-3 px-4 py-3.5 border-b border-white/5 hover:bg-white/5 transition-colors text-left ${
                selectedId === conv.id ? 'bg-white/8' : ''
              }`}
            >
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-[#222] border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-semibold">{initials(conv.customerName)}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white text-sm font-medium truncate">{conv.customerName}</span>
                  <span className="text-white/25 text-[11px] flex-shrink-0">{timeAgo(conv.lastMessageTime)}</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <p className="text-white/40 text-xs truncate">{conv.lastMessage}</p>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {/* Bot indicator */}
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${conv.botActive ? 'bg-green-400' : 'bg-white/20'}`}
                      title={conv.botActive ? 'Bot activo' : 'Bot desactivado'}
                    />
                    {/* Unread badge */}
                    {conv.unreadCount > 0 && (
                      <span className="bg-white text-black text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
