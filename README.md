# ⚡ Bolt - Car Auction Aggregator 

    Status: Archived - this project is unfinished and kept for educational purposes only. I left it untouched for over a year and haven't reviewed it before publishing.

Bolt is an archived experimental project that explored aggregating car-auction listings from multiple online sources. It pairs an Astro + React TypeScript Application (dashboard, import UI, crawler helpers) with a Go-based `core/` service that demonstrates an adapter pattern for site-specific ingestion and normalization.

![Screenshot](/assets/screenshot.png)

## Architecture

```mermaid
flowchart LR
    User[User / Browser] --> App[Astro + React app\nbolt/]
    App --> DB[(Local DB fixtures\nbolt/db/)]
    App --> Core[Go core service\ncore/]
    Core --> Match[Adapter matcher]
    Match --> Free[Auction adapters]
    Free --> Normalize[Normalize listings]
    Normalize --> App
```

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant A as Astro app
    participant C as Core service
    participant S as Site adapter

    U->>A: Open dashboard or import UI
    A->>C: Request crawl / normalize
    C->>S: Fetch site-specific listing data
    S-->>C: Raw auction payload
    C-->>A: Normalized listing data
    A-->>U: Render cards, drawers, settings, and import state
```

Quick overview:

- Application: `bolt/` contains an Astro SSR application with React/TSX components, Tailwind + daisyUI, and local DB fixtures under `bolt/db/` used for development and previews.
- Core: `core/` contains a Go service with adapter examples in `core/internal/adapters/` and a small orchestration server in `core/internal/core/`.

Run notes (for exploration only):

```bash
# Application (Astro)
cd bolt
pnpm install
pnpm dev

# Core (Go)
cd core
go build ./...
# run the built binary (Windows: core.exe)
```

Caveats:
- Adapters and crawlers are prototypes, not production-ready. Respect target sites' robots.txt and scraping policies before running any crawlers.
- Sensitive credentials are not included; if you extend adapters, keep secrets out of source control.
