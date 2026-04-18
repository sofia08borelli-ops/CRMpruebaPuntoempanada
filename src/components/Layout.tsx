import Logo from './Logo'
import Conversations from './conversations/Conversations'
import Products from './products/Products'
import { Section } from '../types'

interface LayoutProps {
  section: Section
  onSection: (s: Section) => void
  onLogout: () => void
}

const NAV_ITEMS: { id: Section; label: string; icon: JSX.Element }[] = [
  {
    id: 'conversations',
    label: 'Conversaciones',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: 'products',
    label: 'Productos',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
]

export default function Layout({ section, onSection, onLogout }: LayoutProps) {
  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-black border-r border-white/8 flex-shrink-0">
        {/* Logo */}
        <div className="p-4 border-b border-white/8">
          <Logo size="sm" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onSection(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 w-full text-left ${
                section === item.id
                  ? 'bg-white text-black'
                  : 'text-white/50 hover:text-white hover:bg-white/8'
              }`}
            >
              <span className={section === item.id ? 'text-black' : 'text-white/40'}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-white/8">
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <span className="text-black font-black text-xs">S</span>
            </div>
            <div className="text-sm text-white/70 font-medium">Sofia</div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/30 hover:text-white/60 hover:bg-white/5 transition-all duration-150"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
        {section === 'conversations' ? (
          <Conversations />
        ) : (
          <Products />
        )}
      </main>

      {/* Mobile bottom navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-white/10 flex z-50">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onSection(item.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all duration-150 ${
              section === item.id ? 'text-white' : 'text-white/30'
            }`}
          >
            <span className={section === item.id ? 'text-white' : 'text-white/30'}>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
        <button
          onClick={onLogout}
          className="flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium text-white/30"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Salir
        </button>
      </nav>
    </div>
  )
}
