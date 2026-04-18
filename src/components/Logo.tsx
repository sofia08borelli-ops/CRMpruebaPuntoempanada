interface LogoProps {
  size?: 'sm' | 'lg'
  className?: string
}

export default function Logo({ size = 'lg', className = '' }: LogoProps) {
  if (size === 'sm') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <EmpanadasIcon width={28} height={28} />
        <div className="leading-none">
          <div className="text-white font-black text-xs tracking-widest uppercase">PUNTO</div>
          <div className="text-white text-[10px] italic" style={{ fontFamily: 'Georgia, serif', marginTop: '-1px' }}>empanadas</div>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div className="flex items-center gap-4">
        <EmpanadasIcon width={64} height={64} />
        <div className="leading-none">
          <div className="text-white font-black text-5xl tracking-widest uppercase leading-none">PUNTO</div>
          <div className="text-white text-3xl italic leading-tight" style={{ fontFamily: 'Georgia, serif', marginTop: '2px' }}>
            empanadas
          </div>
        </div>
      </div>
      <p className="text-white/70 text-sm italic tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
        El sabor de la felicidad
      </p>
    </div>
  )
}

function EmpanadasIcon({ width, height }: { width: number; height: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Empanada body */}
      <path
        d="M32 6 C14 6 4 20 4 32 C4 46 14 58 32 58 C50 58 60 46 60 32 C60 20 50 6 32 6Z"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
      />
      {/* Interior curved line */}
      <path
        d="M14 38 Q20 20 38 16 Q50 14 54 26"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Pinched/crimped edge dots */}
      <circle cx="10" cy="32" r="2.5" fill="white" />
      <circle cx="12" cy="22" r="2.5" fill="white" />
      <circle cx="19" cy="14" r="2.5" fill="white" />
      <circle cx="29" cy="9" r="2.5" fill="white" />
      <circle cx="39" cy="9" r="2.5" fill="white" />
      <circle cx="49" cy="14" r="2.5" fill="white" />
      <circle cx="55" cy="22" r="2.5" fill="white" />
      <circle cx="57" cy="32" r="2.5" fill="white" />
      <circle cx="55" cy="42" r="2.5" fill="white" />
      <circle cx="49" cy="50" r="2.5" fill="white" />
      <circle cx="39" cy="55" r="2.5" fill="white" />
      <circle cx="29" cy="55" r="2.5" fill="white" />
      <circle cx="19" cy="50" r="2.5" fill="white" />
      <circle cx="12" cy="42" r="2.5" fill="white" />
    </svg>
  )
}
