import { useEffect, useRef, useState } from 'react'
import { Conversation } from '../../types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface ChatViewProps {
  conversation: Conversation
  onToggleBot: () => void
  onSend: (text: string) => void
  onBack: () => void
}

function formatTime(iso: string) {
  try {
    return format(new Date(iso), 'HH:mm', { locale: es })
  } catch {
    return ''
  }
}

export default function ChatView({ conversation, onToggleBot, onSend, onBack }: ChatViewProps) {
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation.messages])

  function handleSend() {
    const text = input.trim()
    if (!text) return
    onSend(text)
    setInput('')
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8 bg-black flex-shrink-0">
        {/* Back button (mobile) */}
        <button
          onClick={onBack}
          className="md:hidden text-white/40 hover:text-white mr-1 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-[#222] border border-white/10 flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-semibold">
            {conversation.customerName.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()}
          </span>
        </div>

        {/* Name + phone */}
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-semibold leading-none">{conversation.customerName}</p>
          <p className="text-white/30 text-xs mt-0.5">{conversation.customerPhone}</p>
        </div>

        {/* Bot toggle */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs font-medium ${conversation.botActive ? 'text-green-400' : 'text-white/30'}`}>
            Bot {conversation.botActive ? 'ON' : 'OFF'}
          </span>
          <label className="relative inline-block w-9 h-5 cursor-pointer">
            <input
              type="checkbox"
              checked={conversation.botActive}
              onChange={onToggleBot}
              className="sr-only peer"
            />
            <div
              className={`w-9 h-5 rounded-full transition-colors duration-200 ${
                conversation.botActive ? 'bg-green-500' : 'bg-white/15'
              } relative`}
            >
              <div
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                  conversation.botActive ? 'translate-x-4' : 'translate-x-0.5'
                }`}
              />
            </div>
          </label>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {conversation.messages.map((msg) => {
          const isCustomer = msg.sender === 'customer'
          const isBot = msg.sender === 'bot'

          return (
            <div
              key={msg.id}
              className={`flex ${isCustomer ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className="max-w-[75%]">
                {/* Sender label */}
                {!isCustomer && (
                  <p className="text-[10px] mb-1 ml-1 font-medium tracking-wide uppercase">
                    {isBot ? (
                      <span className="text-green-400/70">Bot</span>
                    ) : (
                      <span className="text-blue-400/70">Agente</span>
                    )}
                  </p>
                )}
                {/* Bubble */}
                <div
                  className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    isCustomer
                      ? 'bg-white text-black rounded-tr-sm'
                      : isBot
                      ? 'bg-[#1a1a1a] border border-white/10 text-white rounded-tl-sm'
                      : 'bg-[#1a2a1a] border border-green-900/40 text-white rounded-tl-sm'
                  }`}
                >
                  {msg.content}
                </div>
                {/* Time */}
                <p className={`text-[10px] mt-1 text-white/20 ${isCustomer ? 'text-right mr-1' : 'ml-1'}`}>
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-white/8 bg-black flex-shrink-0">
        {!conversation.botActive && (
          <p className="text-xs text-amber-400/70 mb-2 flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Bot desactivado — respondés manualmente
          </p>
        )}
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Escribí un mensaje..."
            rows={1}
            className="flex-1 bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/25 resize-none transition-colors"
            style={{ minHeight: '42px', maxHeight: '120px' }}
            onInput={(e) => {
              const t = e.currentTarget
              t.style.height = 'auto'
              t.style.height = Math.min(t.scrollHeight, 120) + 'px'
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center flex-shrink-0 hover:bg-white/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
