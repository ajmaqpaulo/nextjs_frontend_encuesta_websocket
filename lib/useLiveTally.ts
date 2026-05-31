'use client';

import { useEffect, useRef, useState } from 'react';

export interface Tally {
  pollId: string;
  totalVotes: number;
  counts: Record<string, number>;
  version: number;
  closed: boolean;
}

export type LiveState = 'connecting' | 'open' | 'closed' | 'error';

/**
 * WebSocket-backed live tally hook. Reconnects with exponential backoff
 * up to 30 s. Because the backend bus drops slow subscribers, an
 * unexpected close is normal — we just reconnect and the next frame
 * carries the latest authoritative tally.
 */
export function useLiveTally(pollId: string | null): { tally: Tally | null; state: LiveState; droppedFrames: number } {
  const [tally, setTally] = useState<Tally | null>(null);
  const [state, setState] = useState<LiveState>('connecting');
  const dropsRef = useRef(0);
  const wsRef = useRef<WebSocket | null>(null);
  const backoffRef = useRef(500);

  useEffect(() => {
    if (!pollId) return;

    let cancelled = false;

    const connect = () => {
      if (cancelled) return;
      setState('connecting');
      const proto = window.location.protocol === 'https:' ? 'wss' : 'ws';
      // Dev rewrites don't proxy WS, so we point straight at the backend host.
      const url = `${proto}://${window.location.hostname}:8040/api/v1/polls/${pollId}/ws`;
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        backoffRef.current = 500;
        setState('open');
      };
      ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data) as { type: string; tally: Tally };
          if ((msg.type === 'snapshot' || msg.type === 'tally') && msg.tally) {
            setTally((prev) => {
              if (prev && msg.tally.version <= prev.version) {
                // Detected an older or duplicate frame; skip without losing state.
                dropsRef.current += 1;
                return prev;
              }
              return msg.tally;
            });
          }
        } catch {
          // ignore malformed
        }
      };
      ws.onerror = () => setState('error');
      ws.onclose = () => {
        if (cancelled) return;
        setState('closed');
        const delay = Math.min(30_000, backoffRef.current);
        backoffRef.current = Math.min(30_000, backoffRef.current * 2);
        setTimeout(connect, delay);
      };
    };

    connect();
    return () => {
      cancelled = true;
      wsRef.current?.close();
    };
  }, [pollId]);

  return { tally, state, droppedFrames: dropsRef.current };
}
