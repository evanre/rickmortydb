# 🛸 Rick & Morty Database

A modern, responsive single-page application that displays characters from the Rick and Morty universe using the official Rick and Morty API. Built with the latest React ecosystem tools for optimal performance and developer experience.

## ✨ Highlights

- **Character List & Custom Pagination**:
  The official API always returns 20 items per page. To support flexible page sizes (10/20/50), the frontend:
  - Calculates which API pages are needed for the current view.
  - Fetches multiple API pages **in parallel** using `Promise.allSettled`.
  - Merges and slices results to match the requested page size.
  - Caches each API page separately for efficient reuse.
  - Prefetches adjacent pages for smooth navigation.
- **Advanced Filtering**: Debounced search by **name**, filter by **status**, and **gender**.
- **Character Details**: Episode information and external links.
- **Responsive & Accessible UI**: Tailwind CSS, shadcn/ui, Radix UI, full keyboard navigation and screen reader support.
- **Type Safety**: TypeScript + Zod for validated data.
- **Performance Optimizations**: React Compiler, TanStack Query with `keepPreviousData`, caching, and prefetching.
- **Testing**: MSW mocks API calls and **runs in development mode** for a fully offline-friendly workflow. Vitest + React Testing Library handle unit, component, and integration tests _(tests are not yet complete)_.

## 🛠 Tech Stack

- **React 19** with **React Compiler** + Vite\*\*
- **TanStack Query / Router / Table / Form**
- **Tailwind CSS + shadcn/ui + Lucide**
- **Zod** for schema validation
- **MSW**, Vitest, React Testing Library, Happy DOM
- **Bun** Runtime & Package Manager

## 📦 Build & Preview

```bash
git clone <repo>
cd rickmortydb
bun install / npm install
bun run dev / npm run dev
```

The application will be available at `http://localhost:3000`

## 📡 API Endpoints

- GET /api/character — list with filters (name, status, gender, pagination).
- GET /api/character/{ids} — one or multiple ids (e.g., /character/1,2,3).
- GET /api/episode/{ids} — one or multiple ids (e.g., /episode/10,11).

## ⚠️ Limitations

- Public API rate limits.
- No full offline mode (beyond MSW in dev).
- 30s cache window → not real-time.
- API page size fixed (20) → handled by custom client-side pagination above.
