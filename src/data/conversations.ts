import { Conversation } from '../types'

const now = new Date()
const ago = (minutes: number) => new Date(now.getTime() - minutes * 60000).toISOString()

export const mockConversations: Conversation[] = [
  {
    id: '1',
    customerName: 'Valentina López',
    customerPhone: '+5492914123456',
    lastMessage: 'Perfecto! Ya les mando la dirección',
    lastMessageTime: ago(2),
    unreadCount: 3,
    botActive: true,
    messages: [
      { id: 'm1', content: 'Hola! Quiero pedir 12 empanadas', timestamp: ago(25), sender: 'customer' },
      { id: 'm2', content: '¡Hola Valentina! 😊 Tenemos la promo de 12 empanadas por $24.900. ¿Qué sabores querés?', timestamp: ago(24), sender: 'bot' },
      { id: 'm3', content: '6 de carne y 6 de pollo al curry, por favor', timestamp: ago(20), sender: 'customer' },
      { id: 'm4', content: '¿Es para delivery o retiro en local? Si es delivery, necesito tu dirección 📍', timestamp: ago(19), sender: 'bot' },
      { id: 'm5', content: 'Delivery a Brown 1250', timestamp: ago(15), sender: 'customer' },
      { id: 'm6', content: 'Anotado! Brown 1250. Tu pedido: 6 carne + 6 pollo al curry. Total $24.900 + envío. ¿Confirmamos?', timestamp: ago(14), sender: 'bot' },
      { id: 'm7', content: 'Sí, confirmo! ¿Cuánto tarda?', timestamp: ago(10), sender: 'customer' },
      { id: 'm8', content: 'Aproximadamente 40-50 minutos 🕐 ¿Pagás en efectivo o digital?', timestamp: ago(9), sender: 'bot' },
      { id: 'm9', content: 'Mercado Pago', timestamp: ago(5), sender: 'customer' },
      { id: 'm10', content: 'Perfecto! Ya les mando la dirección', timestamp: ago(2), sender: 'customer' },
    ],
  },
  {
    id: '2',
    customerName: 'Martín García',
    customerPhone: '+5492914234567',
    lastMessage: '¿La especial qué lleva?',
    lastMessageTime: ago(5),
    unreadCount: 1,
    botActive: true,
    messages: [
      { id: 'm1', content: 'Buenas! ¿Tienen pizza especial disponible hoy?', timestamp: ago(8), sender: 'customer' },
      { id: 'm2', content: '¡Hola Martín! Sí 🍕 La Pizza Especial Punto está a $24.900 y la de Jamón a $21.100. ¿Te interesa alguna?', timestamp: ago(7), sender: 'bot' },
      { id: 'm3', content: '¿La especial qué lleva?', timestamp: ago(5), sender: 'customer' },
    ],
  },
  {
    id: '3',
    customerName: 'Ana Rodríguez',
    customerPhone: '+5492914345678',
    lastMessage: 'Gracias! Todo muy rico 🔥',
    lastMessageTime: ago(45),
    unreadCount: 0,
    botActive: false,
    messages: [
      { id: 'm1', content: 'Hola! ¿Ya salió mi pedido?', timestamp: ago(90), sender: 'customer' },
      { id: 'm2', content: 'Hola Ana! Ya fue enviado, en unos 15 minutos llega.', timestamp: ago(88), sender: 'agent' },
      { id: 'm3', content: 'Perfecto! Lo estoy esperando', timestamp: ago(80), sender: 'customer' },
      { id: 'm4', content: 'Gracias! Todo muy rico 🔥', timestamp: ago(45), sender: 'customer' },
    ],
  },
  {
    id: '4',
    customerName: 'Carlos Pérez',
    customerPhone: '+5492914456789',
    lastMessage: 'Ok, muchas gracias!',
    lastMessageTime: ago(120),
    unreadCount: 0,
    botActive: true,
    messages: [
      { id: 'm1', content: '¿Cuál es el mínimo para delivery?', timestamp: ago(135), sender: 'customer' },
      { id: 'm2', content: 'El mínimo para delivery es de $2.300. ¿Te ayudo con algo más?', timestamp: ago(134), sender: 'bot' },
      { id: 'm3', content: 'Ok, muchas gracias!', timestamp: ago(120), sender: 'customer' },
    ],
  },
  {
    id: '5',
    customerName: 'María González',
    customerPhone: '+5492914567890',
    lastMessage: '¿Me mandan el link de pago?',
    lastMessageTime: ago(3),
    unreadCount: 2,
    botActive: true,
    messages: [
      { id: 'm1', content: 'Hola! Quiero las 18 empanadas igual que la semana pasada', timestamp: ago(20), sender: 'customer' },
      { id: 'm2', content: '¡Hola María! Con gusto 😊 La promo de 18 empanadas está a $35.200. ¿Los mismos sabores?', timestamp: ago(19), sender: 'bot' },
      { id: 'm3', content: 'Sí, iguales. Delivery a Moreno 850', timestamp: ago(15), sender: 'customer' },
      { id: 'm4', content: 'Perfecto! 18 empanadas a Moreno 850. Total $35.200 + envío. ¿Confirmamos?', timestamp: ago(14), sender: 'bot' },
      { id: 'm5', content: 'Sí! ¿Me mandan el link de pago?', timestamp: ago(3), sender: 'customer' },
    ],
  },
  {
    id: '6',
    customerName: 'Lucas Fernández',
    customerPhone: '+5492914678901',
    lastMessage: '¿Tienen empanadas de verdura?',
    lastMessageTime: ago(1),
    unreadCount: 1,
    botActive: true,
    messages: [
      { id: 'm1', content: '¿Tienen empanadas de verdura?', timestamp: ago(1), sender: 'customer' },
    ],
  },
]
