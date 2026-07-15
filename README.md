# System Design Kingdom

> Architect the realm. Master the system.

System Design Kingdom turns distributed-systems architecture into an explorable fantasy realm. Learners follow live requests across landmarks, inspect engineering concepts through memorable analogies, trigger failures, and prove understanding through challenges.

![System Design Kingdom](public/og.png)

## Highlights

- Interactive architectural realm with eight selectable system landmarks
- Animated request flow from clients and CDN through gateway, load balancer, cache, services, queue, and database
- Realm and engineering-blueprint visualization modes
- Live throughput, p95 latency, and error-rate telemetry
- Database failure simulation with graceful degradation behavior
- Guided learning path, daily quest, XP, progress, lessons, field notes, and quiz
- Resilience challenge with explicit latency and data-loss objectives
- Responsive experience, semantic controls, keyboard focus, and reduced motion
- Mock API, tests, CI, Docker, and bespoke social artwork

## Architecture

```mermaid
flowchart LR
  C["Clients + DNS"] --> CDN["CDN"]
  CDN --> G["API Gateway"]
  G --> L["Load Balancer"]
  L --> A["Application Services"]
  A --> R["Redis Cache"]
  A --> Q["Message Queue"]
  A --> D["Primary Database"]
  D --> X["Read Replica"]
  Q --> W["Async Workers"]
```

## Stack

React 19, Next.js App Router, strict TypeScript, Tailwind CSS tooling, Vinext/Vite, Node tests, Playwright, ESLint, Prettier, GitHub Actions, and Docker.

## Quick start

```bash
git clone https://github.com/PriyankaSDaida/system-design-kingdom.git
cd system-design-kingdom
npm install
npm run dev -- --port 3005
```

Open [http://localhost:3005](http://localhost:3005).

## Commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run format:check
```

## Engineering tradeoffs

- CSS-native cartography keeps the interactive realm lightweight and deterministic; a larger curriculum could use a scene graph or canvas renderer.
- Local component state is sufficient for one learning realm; production progress would live behind authenticated APIs.
- The failure simulator teaches behavior rather than executing infrastructure. A future lab could connect to a deterministic discrete-event engine.
- Fantasy analogies improve recall, while every landmark retains the precise engineering name and operational metric.

## Interview talking points

- Modeling architecture as nodes, edges, state, and simulations
- Teaching availability, latency, caching, backpressure, and consistency visually
- Separating educational metaphor from technically accurate behavior
- Designing deterministic failure scenarios and measurable objectives
- Evolving the map into a reusable curriculum and simulation engine

## Roadmap

- [ ] Additional realms for sharding, event sourcing, search, streaming, and multi-region systems
- [ ] Drag-and-drop architecture challenges with automated scoring
- [ ] Shareable kingdom snapshots and achievement cards
- [ ] Saved learner progress and team classrooms
- [ ] Capacity-planning sandbox with cost, latency, and reliability tradeoffs

Built by **Priyanka S. Daida**. Licensed under MIT.
