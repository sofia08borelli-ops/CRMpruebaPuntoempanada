import Logo from './Logo'

interface LoginProps {
  onLogin: () => void
}

export default function Login({ onLogin }: LoginProps) {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      {/* Subtle top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="w-full max-w-sm flex flex-col items-center gap-10 animate-fade-in">
        {/* Logo */}
        <Logo size="lg" />

        {/* Divider */}
        <div className="w-full flex items-center gap-3">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/30 text-xs uppercase tracking-widest">Panel de acceso</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* User card */}
        <div className="w-full">
          <p className="text-center text-white/40 text-xs uppercase tracking-widest mb-5">
            Seleccioná tu usuario
          </p>
          <button
            onClick={onLogin}
            className="w-full flex items-center gap-4 bg-[#111] hover:bg-[#1a1a1a] border border-white/10 hover:border-white/25 rounded-2xl p-5 transition-all duration-200 group"
          >
            {/* Avatar */}
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform duration-200">
              <span className="text-black font-black text-xl">S</span>
            </div>

            {/* Info */}
            <div className="text-left">
              <p className="text-white font-semibold text-lg leading-none">Sofia</p>
              <p className="text-white/40 text-sm mt-1">Administradora</p>
            </div>

            {/* Arrow */}
            <div className="ml-auto text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-200">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>

        {/* Footer */}
        <p className="text-white/15 text-xs text-center">
          Punto Empanadas — CRM interno
        </p>
      </div>
    </div>
  )
}
