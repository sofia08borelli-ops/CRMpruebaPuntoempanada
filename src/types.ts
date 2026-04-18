export interface Message {
  id: string
  content: string
  timestamp: string
  sender: 'customer' | 'bot' | 'agent'
}

export interface Conversation {
  id: string
  customerName: string
  customerPhone: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  botActive: boolean
  messages: Message[]
}

export interface Product {
  id: string
  name: string
  category: string
  price: number
  available: boolean
  description?: string
}

export type Section = 'conversations' | 'products'
