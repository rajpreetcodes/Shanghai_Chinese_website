export function Lantern({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path d="M30 6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="30" cy="36" rx="22" ry="24" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 28c18-6 36-6 36 0M12 44c18 6 36 6 36 0" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <rect x="22" y="10" width="16" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="22" y="58" width="16" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M30 64v8M26 72h8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function CloudBrocade({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path
        d="M10 40c6-10 18-10 24 0 6-12 20-12 26 0 6-14 22-14 28 0 6-10 18-10 24 0 6-12 20-12 26 0 6-10 18-10 24 0 6-12 20-12 26 0 6-10 18-10 24 0"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function DragonMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <path
        d="M50 18c-8 0-14 6-14 14 0 6 4 10 10 12-8 2-14 8-14 16 0 10 8 18 18 18s18-8 18-18c0-8-6-14-14-16 6-2 10-6 10-12 0-8-6-14-14-14z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="50" cy="32" r="2" fill="currentColor" opacity="0.8" />
      <circle cx="50" cy="58" r="3" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export function Chopsticks({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path d="M2 6L118 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 14L118 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="116" cy="10" r="1.5" fill="currentColor" />
      <circle cx="116" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <rect x="6" y="6" width="68" height="68" rx="4" fill="#C8372D" />
      <rect x="10" y="10" width="60" height="60" rx="2" fill="none" stroke="#F5E8C9" strokeWidth="1" />
      <text x="40" y="35" textAnchor="middle" fill="#F5E8C9" fontFamily="serif" fontWeight="700" fontSize="18">上海</text>
      <text x="40" y="58" textAnchor="middle" fill="#F5E8C9" fontFamily="serif" fontWeight="700" fontSize="13">2010</text>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="font-chinese text-2xl font-bold leading-none text-brand-gold">上海</span>
      <span className="h-8 w-px bg-brand-gold/40" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-wide text-brand-cream-50">SHANGHAI</span>
        <span className="text-[10px] uppercase tracking-[0.28em] text-brand-gold mt-0.5">Chinese Cuisine</span>
      </span>
    </div>
  );
}
