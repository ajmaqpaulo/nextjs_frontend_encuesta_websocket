export interface Option { id: string; label: string; votes: number; }
export interface Poll {
  id: string;
  question: string;
  options: Option[];
  totalVotes: number;
  closed: boolean;
  version: number;
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) } });
  const body = res.headers.get('content-type')?.includes('application/json') ? await res.json() : await res.text();
  if (!res.ok) {
    const code = typeof body === 'object' && body && 'code' in body ? String((body as { code: unknown }).code) : 'HTTP_' + res.status;
    const message = typeof body === 'object' && body && 'message' in body ? String((body as { message: unknown }).message) : res.statusText;
    const err = new Error(message) as Error & { code: string };
    err.code = code;
    throw err;
  }
  return body as T;
}

export const api = {
  listPolls: () => call<{ polls: Poll[] }>('/api/v1/polls'),
  createPoll: (body: { question: string; options: string[] }) =>
    call<Poll>('/api/v1/polls', { method: 'POST', body: JSON.stringify(body) }),
  getPoll: (id: string) => call<Poll>(`/api/v1/polls/${id}`),
  vote: (id: string, optionId: string) =>
    call<Poll>(`/api/v1/polls/${id}/vote`, { method: 'POST', body: JSON.stringify({ optionId }) }),
};
