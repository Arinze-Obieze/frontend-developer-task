# Frontend Assessment

A production-minded Content Explorer built with Next.js App Router, TypeScript, Tailwind CSS, and the public DummyJSON API.

Live URL: https://frontend-assessment-arinze.xboss000000.workers.dev

## Setup

```bash
git clone <repo-url>
cd frontend-assessment-arinze
npm install
npm run dev
```

Additional commands:

```bash
npm run test
npm run lint
npm run build
npm run preview
```

## Public API Choice

This project uses the public [DummyJSON products API](https://dummyjson.com/docs/products).

Why this API:

- It is public and free to use.
- It supports listing, single-item detail, pagination, categories, and search-friendly product data.
- It provides images and metadata needed to satisfy the assessment brief without relying on private credentials.

## Implemented Features

- Server-rendered listing page with 20 items per page
- Responsive product grid for mobile, tablet, and desktop
- URL-driven search with a 400ms debounce
- Category filter reflected in the URL
- Pagination with shareable state
- Dynamic detail page at `/products/[id]`
- Server-level data fetching for listing and detail pages
- Metadata on the detail page including title, description, and Open Graph image
- Breadcrumb navigation back to the listing
- Dedicated loading, error, empty, and not-found states
- Graceful image fallback handling
- Two meaningful tests using Vitest and React Testing Library

## Architecture Decisions

- `app/` contains route files and route-level UI states such as `loading.tsx` and `error.tsx`.
- `components/` contains reusable presentation components.
- `lib/api/` owns external data access so components never call `fetch()` directly.
- `lib/utils/` contains formatting and query-string helpers.
- `types/` centralizes shared TypeScript models for product data and search params.

This keeps data fetching, state parsing, and rendering concerns clearly separated.

## Performance Optimizations

- `next/image` is used for product imagery with explicit sizing and priority for above-the-fold cards.
- `next/font` is used for optimized font loading.
- Next.js fetch caching is configured intentionally:
  - listing page: `revalidate: 10 minutes`
  - detail page: `revalidate: 30 minutes`
  - categories: `revalidate: 24 hours`
- Search controls are dynamically imported to keep the server-rendered route shell lightweight.
- Cloudflare static asset cache headers are configured in `public/_headers` for immutable assets.

## Pagination Decision

Pagination was chosen over infinite scroll because it makes URL state easier to share, keeps navigation predictable, improves accessibility, and is simpler to validate in an assessment setting.

## Testing

Current tests cover:

- empty-state rendering
- search parameter parsing and query-string generation

## Deployment

Cloudflare Workers is the target deployment platform for this project.

Included deployment files:

- `open-next.config.ts`
- `wrangler.jsonc`
- `public/_headers`

Scripts:

- `npm run preview` builds the app with OpenNext and runs it locally in the Workers runtime.
- `npm run deploy` builds and deploys the app to Cloudflare Workers.

Deployment notes:

- The project uses `@opennextjs/cloudflare` and `wrangler`.
- The Wrangler config enables `nodejs_compat`, which is required for this setup.
- Static assets are configured for long-lived immutable caching through Cloudflare headers.
- Live deployment: https://frontend-assessment-arinze.xboss000000.workers.dev

## Trade-offs And Limitations

- When search and category filters are combined, the app fetches the full product set from DummyJSON and filters server-side before paginating. This keeps the UX compliant and shareable, but a larger production dataset would need a more query-capable upstream API.
- The current implementation focuses on the core rubric first rather than bonus tasks.
- A live Cloudflare deployment still needs to be executed from an authenticated Cloudflare account.

## If I Had 2 More Hours

- Add a stronger product image gallery on the detail page with thumbnail switching.
- Add a visible cache verification strategy for listing responses and document the result.
- Run Lighthouse and accessibility audits, then document exact scores and fixes.
