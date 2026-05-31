# nextjs_frontend_encuesta_websocket

Next.js console for the **Encuesta WebSocket** API. Lets you create polls,
cast votes, and watch tallies update in real time across every open browser
tab via a WebSocket subscription to the Go backend.

> Companion backend: **`go_backend_encuesta_websocket`**

---

## What this UI demonstrates

| Topic | Detail |
|---|---|
| Next.js App Router | Server components + Client islands · `app/` directory layout |
| React 19 | RC features (where stable), client-only hooks for WS lifecycle |
| WebSocket lifecycle | Connect on mount, listen for `poll.created` / `poll.voted` / `poll.closed`, reconcile local state, clean up on unmount |
| State sync | REST gives the initial snapshot; WebSocket is the live source of truth — both reconciled by `pollId` and `version` |
| UX | Loading / empty / error states · optimistic vote with rollback on conflict |
| Tooling | TailwindCSS · `next dev` HMR · TypeScript strict |

---

## Stack

- **Next.js** 15 (App Router)
- **React** 19 RC
- **TailwindCSS** 3
- **TypeScript** 5

---

## Requirements

- Node.js **20+**
- The companion backend running and reachable
  - REST: `http://localhost:8040`
  - WebSocket: `ws://localhost:8040/ws`

---

## Quick start

```bash
npm install
npm run dev
```

The dev server listens on `http://localhost:5176` by default (configured in
`package.json`). To run alongside other portfolio frontends, override:

```bash
npx next dev --port 5177
```

---

## Project structure

```
frontend/
├── app/
│   ├── layout.tsx        Root layout, global font + container
│   ├── page.tsx          Landing page composing the poll form + results
│   └── globals.css       Tailwind layers + design tokens
├── components/
│   ├── Header.tsx
│   ├── CreatePollForm.tsx
│   └── PollResults.tsx   Subscribes to /ws and re-renders on each event
├── lib/                  Fetch helpers, WS client, types shared with the API
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev`   | Next.js dev server on `:5176` (or override with `--port`) |
| `npm run build` | Production build |
| `npm start`     | Run the production build on `:5176` |
| `npm run lint`  | Next + ESLint |

---

## Configuration

In production, point the WebSocket and REST client at your deployed backend
via environment variables prefixed with `NEXT_PUBLIC_`:

```
NEXT_PUBLIC_API_BASE=https://api.example.com
NEXT_PUBLIC_WS_URL=wss://api.example.com/ws
```

The dev defaults assume `http://localhost:8040`.

---

## License

MIT — see `LICENSE`.

## Author

Paulo Andrade
