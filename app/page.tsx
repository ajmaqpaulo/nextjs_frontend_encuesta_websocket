'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { CreatePollForm } from '@/components/CreatePollForm';
import { PollResults } from '@/components/PollResults';
import { api, type Poll } from '@/lib/api';

if (typeof window !== 'undefined' && !window.__paandradeBanner) {
  window.__paandradeBanner = true;
  const b = String.raw`
 ____   _    _   _ ____  ____      _    ____  _____
|  _ \ / \  | \ | |  _ \|  _ \    / \  |  _ \| ____|
| |_) / _ \ |  \| | | | | |_) |  / _ \ | | | |  _|
|  __/ ___ \| |\  | |_| |  _ <  / ___ \| |_| | |___
|_| /_/   \_\_| \_|____/|_| \_\/_/   \_\____/|_____|
`;
  // eslint-disable-next-line no-console
  console.log('%c' + b, 'color:#4f46e5;font-family:"Courier New",monospace;font-weight:700');
  // eslint-disable-next-line no-console
  console.log('%c04 . encuesta-websocket . Next.js . Go backend . WebSocket fanout',
    'color:#475569;font-family:Arial;font-size:12px;letter-spacing:.12em');
}

declare global { interface Window { __paandradeBanner?: boolean; } }

export default function HomePage() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [active, setActive] = useState<Poll | null>(null);

  useEffect(() => {
    api.listPolls().then(({ polls }) => {
      setPolls(polls);
      if (polls.length > 0 && !active) setActive(polls[0]);
    }).catch(console.error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onCreated(poll: Poll) {
    setPolls((prev) => [poll, ...prev]);
    setActive(poll);
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 md:px-10 py-10">
        <section className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-ink-900 tracking-tight">
            Vote and see every browser update
            <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-violet-600 bg-clip-text text-transparent"> in milliseconds</span>.
          </h1>
          <p className="mt-5 text-base text-ink-600 leading-relaxed">
            The Go backend broadcasts each tally over WebSocket with bounded
            per-subscriber buffers — slow clients are eventually evicted, fast
            ones never wait. Open this page in two tabs and watch.
          </p>
        </section>

        <section className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CreatePollForm onCreated={onCreated} />

          <div className="lg:col-span-2 space-y-6">
            {active && <PollResults poll={active} />}
            {polls.length > 1 && (
              <div className="glass rounded-3xl p-6">
                <p className="label-eyebrow mb-3">Recent polls</p>
                <ul className="space-y-2">
                  {polls.map((p) => (
                    <li key={p.id}>
                      <button onClick={() => setActive(p)}
                              className={['w-full text-left rounded-xl px-3 py-2 text-sm transition',
                                p.id === active?.id ? 'bg-ink-900 text-white' : 'bg-white/60 hover:bg-white text-ink-700'].join(' ')}>
                        <span className="font-semibold">{p.question}</span>
                        <span className="ml-2 num-display text-xs opacity-75">{p.totalVotes} votes</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-7xl px-6 md:px-10 pb-12">
        <p className="text-xs text-ink-500">
          Built by <span className="font-semibold text-ink-700">PAANDRADE</span> . App 04 . Next.js . Go . WebSocket
        </p>
      </footer>
    </>
  );
}
