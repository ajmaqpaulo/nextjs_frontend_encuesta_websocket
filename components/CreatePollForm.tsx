'use client';

import { useState } from 'react';
import { api, type Poll } from '@/lib/api';

export function CreatePollForm({ onCreated }: { onCreated: (poll: Poll) => void }) {
  const [question, setQuestion] = useState('Best Latin American author?');
  const [options, setOptions] = useState<string[]>(['Garcia Marquez', 'Borges', 'Vargas Llosa', 'Cortazar']);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateOption(i: number, value: string) {
    setOptions((prev) => prev.map((o, idx) => (idx === i ? value : o)));
  }
  function addOption() { if (options.length < 8) setOptions([...options, '']); }
  function removeOption(i: number) { if (options.length > 2) setOptions(options.filter((_, idx) => idx !== i)); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const poll = await api.createPoll({
        question: question.trim(),
        options: options.map((o) => o.trim()).filter(Boolean),
      });
      onCreated(poll);
    } catch (err) {
      setError((err as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="glass-strong rounded-3xl p-6">
      <p className="label-eyebrow">Create a poll</p>
      <h2 className="mt-1 text-xl font-semibold text-ink-900">Question + options</h2>

      <label className="block mt-5">
        <span className="label-eyebrow">Question</span>
        <input value={question} onChange={(e) => setQuestion(e.target.value)}
               className="mt-1 w-full rounded-xl bg-white/70 border border-ink-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500" />
      </label>

      <div className="mt-4">
        <p className="label-eyebrow">Options (2..8)</p>
        <ul className="mt-2 space-y-2">
          {options.map((o, i) => (
            <li key={i} className="flex gap-2">
              <input value={o} onChange={(e) => updateOption(i, e.target.value)}
                     className="flex-1 rounded-xl bg-white/70 border border-ink-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500" />
              <button type="button" onClick={() => removeOption(i)}
                      className="rounded-xl bg-white/70 border border-ink-200 px-3 text-xs font-semibold text-ink-600 hover:bg-rose-50 hover:text-rose-700">
                remove
              </button>
            </li>
          ))}
        </ul>
        {options.length < 8 && (
          <button type="button" onClick={addOption}
                  className="mt-2 label-eyebrow text-ink-600 hover:text-ink-900">+ add option</button>
        )}
      </div>

      {error && <p className="mt-4 text-sm text-rose-700 bg-rose-100/60 rounded-xl px-3 py-2">{error}</p>}

      <button type="submit" disabled={busy}
              className="mt-5 w-full rounded-full bg-ink-900 text-white text-sm font-semibold py-2.5 disabled:opacity-50 hover:bg-ink-800 transition">
        {busy ? 'Creating...' : 'Create poll'}
      </button>
    </form>
  );
}
