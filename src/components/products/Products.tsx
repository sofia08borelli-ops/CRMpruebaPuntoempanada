import { useState } from 'react'
import { Product } from '../../types'
import { initialProducts, CATEGORY_ORDER, CATEGORY_ICONS } from '../../data/products'

function formatPrice(n: number) {
  return n > 0 ? `$${n.toLocaleString('es-AR')}` : '—'
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editPrice, setEditPrice] = useState('')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string>('Todos')

  const categories = ['Todos', ...CATEGORY_ORDER]

  const visible =
    activeCategory === 'Todos'
      ? products
      : products.filter((p) => p.category === activeCategory)

  const grouped = CATEGORY_ORDER.reduce<Record<string, Product[]>>((acc, cat) => {
    const items = visible.filter((p) => p.category === cat)
    if (items.length > 0) acc[cat] = items
    return acc
  }, {})

  function startEdit(p: Product) {
    setEditingId(p.id)
    setEditPrice(p.price > 0 ? String(p.price) : '')
  }

  function confirmEdit(id: string) {
    const val = parseInt(editPrice.replace(/\D/g, ''), 10)
    if (isNaN(val) || val < 0) return
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, price: val } : p)))
    setEditingId(null)
    setSaved(false)
  }

  function toggleAvailable(id: string) {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, available: !p.available } : p)))
    setSaved(false)
  }

  async function handleSave() {
    setSaving(true)
    // In production: POST products to n8n webhook (VITE_WEBHOOK_UPDATE_PRODUCTS)
    // The webhook updates the agent's memory/knowledge base
    await new Promise((r) => setTimeout(r, 900))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="flex flex-col h-full pb-14 md:pb-0">
      {/* Header */}
      <div className="px-5 pt-5 pb-3 border-b border-white/8 flex-shrink-0">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-white font-semibold text-base">Productos y precios</h1>
            <p className="text-white/30 text-xs mt-0.5">Los cambios impactan en la memoria del agente</p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex-shrink-0 ${
              saved
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-white text-black hover:bg-white/90 active:scale-95 disabled:opacity-50'
            }`}
          >
            {saving ? (
              <>
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" strokeLinecap="round" />
                </svg>
                Guardando...
              </>
            ) : saved ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Guardado
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" />
                </svg>
                Guardar cambios
              </>
            )}
          </button>
        </div>

        {/* Category filter tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                activeCategory === cat
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-white/40 hover:text-white/70 hover:bg-white/8'
              }`}
            >
              {cat !== 'Todos' && CATEGORY_ICONS[cat] ? `${CATEGORY_ICONS[cat]} ` : ''}{cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-base">{CATEGORY_ICONS[category]}</span>
              <h2 className="text-white/60 text-xs font-semibold uppercase tracking-widest">{category}</h2>
              <div className="flex-1 h-px bg-white/8" />
            </div>

            <div className="space-y-1.5">
              {items.map((product) => (
                <div
                  key={product.id}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-150 ${
                    product.available
                      ? 'bg-[#111] border-white/8 hover:border-white/15'
                      : 'bg-[#0d0d0d] border-white/4 opacity-60'
                  }`}
                >
                  {/* Name */}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium leading-none ${product.available ? 'text-white' : 'text-white/40'}`}>
                      {product.name}
                    </p>
                    {product.description && (
                      <p className="text-white/25 text-xs mt-1">{product.description}</p>
                    )}
                    {!product.available && (
                      <span className="inline-block mt-1 text-[10px] text-white/25 border border-white/10 rounded px-1.5 py-0.5 uppercase tracking-wider">
                        Sin stock
                      </span>
                    )}
                  </div>

                  {/* Price edit */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {editingId === product.id ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-white/40 text-sm">$</span>
                        <input
                          type="text"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value.replace(/\D/g, ''))}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') confirmEdit(product.id)
                            if (e.key === 'Escape') setEditingId(null)
                          }}
                          autoFocus
                          className="w-28 bg-[#222] border border-white/20 rounded-lg px-2 py-1.5 text-sm text-white text-right focus:outline-none focus:border-white/40"
                        />
                        <button
                          onClick={() => confirmEdit(product.id)}
                          className="w-7 h-7 bg-white text-black rounded-lg flex items-center justify-center hover:bg-white/90 transition-colors"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="w-7 h-7 text-white/30 hover:text-white rounded-lg flex items-center justify-center transition-colors"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => startEdit(product)}
                        className="group flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                      >
                        <span className="text-sm font-semibold tabular-nums">{formatPrice(product.price)}</span>
                        <svg className="opacity-0 group-hover:opacity-100 transition-opacity text-white/40" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                    )}

                    {/* Availability toggle */}
                    <div className="w-px h-4 bg-white/10 mx-1" />
                    <label className="relative cursor-pointer flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={product.available}
                        onChange={() => toggleAvailable(product.id)}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-9 h-5 rounded-full transition-colors duration-200 ${
                          product.available ? 'bg-green-500' : 'bg-white/10'
                        } relative`}
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                            product.available ? 'translate-x-4' : 'translate-x-0.5'
                          }`}
                        />
                      </div>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
