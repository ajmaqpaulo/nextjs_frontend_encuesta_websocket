'use client';

import { useEffect, useState } from 'react';

export function Header() {
  const [apiUp, setApiUp] = useState<'live' | 'down' | 'idle'>('idle');

  useEffect(() => {
    const probe = async () => {
      try {
        const r = await fetch('/health/ready');
        setApiUp(r.ok ? 'live' : 'down');
      } catch { setApiUp('down'); }
    };
    probe();
    const t = setInterval(probe, 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/60 border-b border-white/60">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-4 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink-900 text-white shadow-md">
            <span className="text-[11px] font-bold tracking-tight">PA</span>
          </span>
          <div className="leading-tight">
            <p className="label-eyebrow">04 . portfolio</p>
            <p className="text-sm font-semibold text-ink-900 tracking-tight">Encuesta Live</p>
          </div>
        </div>
        <span className={[
          'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
          apiUp === 'live' ? 'bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20'
          : apiUp === 'down' ? 'bg-rose-500/10 text-rose-700 ring-1 ring-rose-500/20'
          : 'bg-slate-500/10 text-slate-600 ring-1 ring-slate-500/20'].join(' ')}>
          <span className={['h-1.5 w-1.5 rounded-full', apiUp === 'live' ? 'bg-emerald-500' : apiUp === 'down' ? 'bg-rose-500' : 'bg-slate-400'].join(' ')} />
          {apiUp === 'live' ? 'API live' : apiUp === 'down' ? 'API offline' : 'checking'}
        </span>
      </div>
    </header>
  );
}
