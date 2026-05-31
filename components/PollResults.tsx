'use client';

import { useState } from 'react';
import { api, type Poll } from '@/lib/api';
import { useLiveTally, type LiveState } from '@/lib/useLiveTally';

const stateLabel: Record<LiveState, string> = {
  connecting: 'connecting',
  open: 'live',
  closed: 'reconnecting',
  error: 'error',
};
const stateTone: Record<LiveState, string> = {
  connecting: 'bg-slate-500/10 text-slate-600 ring-1 ring-slate-500/20',
  open: 'bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20',
  closed: 'bg-amber-500/10 text-amber-700 ring-1 ring-amber-500/20',
  error: 'bg-rose-500/10 text-rose-700 ring-1 ring-rose-500/20',
};

export function PollResults({ poll }: { poll: Poll }) {
  const { tally, state, droppedFrames } = useLiveTally(poll.id);
  const [voting, setVoting] = useState<string | null>(null);

  const counts = tally?.counts ?? Object.fromEntries(poll.options.map((o) => [o.id, o.votes]));
  const total = tally?.totalVotes ?? poll.totalVotes;

  async function castVote(optionId: string) {
    setVoting(optionId);
    try { await api.vote(poll.id, optionId); }
    catch (err) { console.error(err); }
    finally { setVoting(null); }
  }

  return (
    <section className="glass-strong rounded-3xl p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="label-eyebrow">Poll . {poll.id}</p>
          <h2 className="mt-1 text-xl font-semibold text-ink-900">{poll.question}</h2>
        </div>
        <span className={['inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide', stateTone[state]].join(' ')}>
          {stateLabel[state]}
        </span>
      </div>

      <ul className="mt-6 space-y-3">
        {poll.options.map((option) => {
          const votes = counts[option.id] ?? 0;
          const pct = total > 0 ? Math.round((votes / total) * 100) : 0;
          return (
            <li key={option.id}>
              <button type="button"
                      disabled={voting !== null}
                      onClick={() => castVote(option.id)}
                      className="w-full text-left rounded-2xl bg-white/70 border border-ink-200 px-4 py-3 hover:bg-white transition disabled:opacity-60">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-ink-900">{option.label}</span>
                  <span className="num-display text-xs text-ink-500">{votes} votes . {pct}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-ink-900/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-violet-500 transition-all duration-500"
                       style={{ width: pct + '%' }} />
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-xs text-ink-500 num-display">
        Total {total} . version {tally?.version ?? poll.version} . dropped frames {droppedFrames}
      </p>
    </section>
  );
}
