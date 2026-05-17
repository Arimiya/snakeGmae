# SnakeX

Modern browser-based Snake game built with Next.js, TypeScript, Canvas, Zustand, and Framer Motion.

## Features

- **Classic**, **Time Attack**, **Survival**, and **Endless** game modes
- Canvas rendering with particle effects
- Power-ups: shield, ghost, double score, and more
- Combo scoring system
- Three unlockable themes (neon, arcade, minimal)
- Local high score persistence
- Keyboard + touch controls
- PWA manifest (installable shell)

## Getting started

```bash
npm install --strict-ssl=false   # if SSL issues on your network
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Controls

| Input | Action |
|-------|--------|
| Arrow keys / WASD | Move |
| Space / Escape | Pause |
| On-screen D-pad | Mobile |

## Project structure

```
src/
  app/           # Next.js routes
  components/    # UI and screens
  game/          # Engine, systems, hooks
  store/         # Zustand state
  services/      # Audio, etc.
  types/
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production build

## Roadmap

- Phase 3: Auth, PostgreSQL, online leaderboards (see PRD)
- Phase 4: Multiplayer, achievements, daily challenges
