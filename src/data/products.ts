import { Product } from '../types'

export const initialProducts: Product[] = [
  // PROMOS
  { id: 'promo1', name: '12 Empanadas', category: 'Promos', price: 24900, available: true },
  { id: 'promo2', name: '18 Empanadas', category: 'Promos', price: 35200, available: true },
  { id: 'promo3', name: '24 Empanadas', category: 'Promos', price: 44400, available: true },
  { id: 'promo4', name: '2 Pizzas Mozzarella Clásica', category: 'Promos', price: 29500, available: true, description: '+$3.500/pizza adicional' },
  { id: 'promo5', name: 'Docena + Gaseosa 1.5L', category: 'Promos', price: 27200, available: true },
  { id: 'promo6', name: '2 Docenas + Pizza Mozzarella', category: 'Promos', price: 49500, available: true },
  { id: 'promo7', name: 'Docena + Pizza Mozzarella', category: 'Promos', price: 37000, available: true },

  // EMPANADAS
  { id: 'emp1', name: 'Empanada (por unidad)', category: 'Empanadas', price: 2450, available: true, description: 'Todos los sabores disponibles' },

  // PIZZAS
  { id: 'piz1', name: 'Pizza de Jamón', category: 'Pizzas', price: 21100, available: true },
  { id: 'piz2', name: 'Pizza Especial Punto', category: 'Pizzas', price: 24900, available: true },
  { id: 'piz3', name: 'Pizza Mozzarella Clásica', category: 'Pizzas', price: 0, available: false },
  { id: 'piz4', name: 'Pizza Napolitana', category: 'Pizzas', price: 0, available: false },
  { id: 'piz5', name: 'Pizza Fugaza', category: 'Pizzas', price: 0, available: false },

  // SALSAS
  { id: 'sal1', name: 'Salsa Picante', category: 'Salsas', price: 700, available: true },
  { id: 'sal2', name: 'Salsa Barbacoa', category: 'Salsas', price: 700, available: true },
  { id: 'sal3', name: 'Salsa Chimichurri', category: 'Salsas', price: 700, available: true },
  { id: 'sal4', name: 'Salsa Criolla', category: 'Salsas', price: 700, available: true },
  { id: 'sal5', name: 'Salsa Queso Cheddar', category: 'Salsas', price: 700, available: true },

  // BEBIDAS
  { id: 'beb1', name: 'Coca-Cola 500ml', category: 'Bebidas', price: 2400, available: true },
  { id: 'beb2', name: 'Coca-Cola 1.5L', category: 'Bebidas', price: 4200, available: true },
  { id: 'beb3', name: 'Coca-Cola 2.25L', category: 'Bebidas', price: 5800, available: true },
  { id: 'beb4', name: 'Sprite 500ml', category: 'Bebidas', price: 2400, available: true },
  { id: 'beb5', name: 'Fanta 500ml', category: 'Bebidas', price: 2400, available: true },
  { id: 'beb6', name: 'Agua Bon Aqua', category: 'Bebidas', price: 2200, available: true },
  { id: 'beb7', name: 'Aqua Pomelo', category: 'Bebidas', price: 2500, available: true },
  { id: 'beb8', name: 'Aqua Manzana', category: 'Bebidas', price: 2500, available: true },
  { id: 'beb9', name: 'Aqua Pera', category: 'Bebidas', price: 2500, available: true },
  { id: 'beb10', name: 'Aqua Limonada', category: 'Bebidas', price: 2500, available: true },

  // CERVEZAS
  { id: 'cer1', name: 'Quilmes Clásica 473ml', category: 'Cervezas', price: 2000, available: true },
  { id: 'cer2', name: 'Brahma 473ml', category: 'Cervezas', price: 2100, available: true },
  { id: 'cer3', name: '1890 473ml', category: 'Cervezas', price: 1800, available: true },
  { id: 'cer4', name: 'Stella Artois 473ml', category: 'Cervezas', price: 0, available: false },
  { id: 'cer5', name: 'Budweiser 473ml', category: 'Cervezas', price: 0, available: false },
  { id: 'cer6', name: 'Andes 473ml', category: 'Cervezas', price: 0, available: false },
]

export const CATEGORY_ORDER = ['Promos', 'Empanadas', 'Pizzas', 'Salsas', 'Bebidas', 'Cervezas']

export const CATEGORY_ICONS: Record<string, string> = {
  Promos: '🎁',
  Empanadas: '🥟',
  Pizzas: '🍕',
  Salsas: '🌶️',
  Bebidas: '🥤',
  Cervezas: '🍺',
}
