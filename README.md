# Rick & Morty Character Database

A modern, responsive single-page application that displays characters from the Rick and Morty universe using the official Rick and Morty API. Built with the latest React ecosystem tools for optimal performance and developer experience.

## ✨ Features

- **Character List & Pagination**: Browse through all Rick and Morty characters with intelligent client-side pagination
- **Advanced Filtering**: Filter characters by name (with debouncing) and status (alive/dead/unknown)
- **Character Details**: Detailed character view with episode information and external links
- **URL State Persistence**: All filters and pagination state persisted in URL for bookmarking and sharing
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile
- **Accessible**: Full keyboard navigation and screen reader support
- **Type Safety**: 100% TypeScript with Zod validation - no `any` types or assertions
- **Performance Optimized**: React Compiler, query caching, prefetching, and efficient pagination
- **Robust Testing**: Comprehensive test suite with MSW for API mocking

## 🛠 Technology Stack

### Core Framework & Libraries

- **React 19** with **React Compiler** - Latest React with automatic optimization
- **TypeScript** - Full type safety throughout the application
- **Vite** - Fast development and optimized builds

### State Management & Data Fetching

- **TanStack Query** - Server state management with caching and background updates
- **TanStack Router** - Type-safe routing with URL state management
- **TanStack Table** - Powerful data table with manual pagination
- **TanStack Form** - Type-safe form handling with validation

### UI & Styling

- **shadcn/ui** - Modern, accessible component library
- **Radix UI** - Headless UI primitives for accessibility
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons

### Validation & API

- **Zod** - TypeScript-first schema validation
- **rickmortyapi** - Official Rick and Morty API client

### Testing

- **Vitest** - Fast unit testing framework
- **React Testing Library** - Testing utilities focused on user behavior
- **Happy DOM** - Lightweight DOM implementation for testing
- **MSW (Mock Service Worker)** - API mocking for deterministic tests

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd rickmortydb
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Preview production build
- `npm test` - Run test suite

## 🏗 Architecture

### Key Design Decisions

#### 1. Client-Side Pagination Strategy

The Rick and Morty API uses a fixed page size of 20 items. To support user-configurable page sizes (10/20/50), we implemented intelligent client-side pagination:

- Calculate required API pages based on user's page size and current page
- Fetch multiple API pages in parallel when needed
- Slice results to exact user-requested page size
- Cache individual API pages for efficiency

#### 2. URL State Management

All filter and pagination state is stored in the URL using TanStack Router:

```typescript
// URL params schema with validation and defaults
const searchParamsSchema = z.object({
  page: z
    .string()
    .transform((val) => parseInt(val, 10))
    .default(1),
  pageSize: z.union([z.literal(10), z.literal(20), z.literal(50)]).default(20),
  name: z
    .string()
    .transform((val) => val.trim())
    .default(''),
  status: z.enum(['alive', 'dead', 'unknown']).optional(),
});
```

#### 3. Performance Optimizations

- **React Compiler**: Automatic memoization and optimization
- **Query Caching**: TanStack Query with 30s stale time
- **Prefetching**: Adjacent pages and character details on hover
- **Debounced Search**: 300ms debounce on name filter
- **keepPreviousData**: Prevents loading flickering during pagination

#### 4. Type Safety

- All API responses validated with Zod schemas
- Strict TypeScript configuration with no `any` or `as` assertions
- Type-safe router with validated params and search state
- Form validation with typed schemas

## 🧪 Testing Strategy

### Test Coverage

- **Unit Tests**: Individual functions and utilities
- **Component Tests**: User interactions and rendering
- **Integration Tests**: Full user flows with mocked APIs
- **Schema Tests**: Validation logic and edge cases

### MSW API Mocking

Tests use Mock Service Worker to provide deterministic API responses:

```typescript
// Handlers intercept API calls during tests
export const handlers = [
  http.get('https://rickandmortyapi.com/api/character', ({ request }) => {
    // Custom logic for filtering and pagination
    return HttpResponse.json(mockedResponse);
  }),
];
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test CharactersList.test.tsx
```

## 🎨 User Experience

### Accessibility Features

- Full keyboard navigation
- Screen reader support with ARIA labels
- Focus management and visual indicators
- High contrast support
- Semantic HTML structure

### Responsive Design

- Mobile-first responsive layout
- Touch-friendly interface on mobile devices
- Adaptive table layouts for different screen sizes
- Optimized loading states and skeleton screens

### Error Handling

- Graceful API error handling with user-friendly messages
- Retry mechanisms for failed requests
- Empty states with helpful actions
- Form validation with clear error messages
- Toast notifications for user feedback

### Loading States

- Skeleton loading for smooth perceived performance
- `keepPreviousData` to show previous results while loading new data
- Loading indicators for long-running operations
- Optimistic updates where appropriate

## 📡 API Integration

The application consumes the [Rick and Morty API](https://rickandmortyapi.com/) through several endpoints:

- `GET /api/character` - Character list with filtering
- `GET /api/character/{id}` - Individual character details
- `GET /api/episode/{id}` - Episode information

### Data Flow

1. User interacts with filters/pagination
2. URL state updates via TanStack Router
3. TanStack Query detects param changes
4. API calls made through our wrapper class
5. Responses validated with Zod schemas
6. UI updates with new data

## 🔧 Development

### Adding New Components

1. Create component in `src/components/`
2. Add corresponding test file
3. Export from main components index if needed
4. Follow existing patterns for props and styling

### Extending API Integration

1. Add new schema to `src/lib/schemas.ts`
2. Extend API class in `src/lib/api.ts`
3. Create query hooks in `src/lib/queries.ts`
4. Add MSW handlers for testing

### Debugging

- React DevTools available in development
- TanStack Query DevTools for query inspection
- TanStack Router DevTools for route debugging
- Detailed error boundaries with stack traces

## 📦 Build & Deployment

### Production Build

```bash
npm run build
```

The build generates optimized static files in the `dist/` directory:

- Automatic code splitting
- CSS optimization and purging
- Asset optimization and compression
- TypeScript compilation with strict checks

### Performance Metrics

- Bundle size: ~385KB (gzipped: ~117KB)
- First Contentful Paint: < 2s
- Time to Interactive: < 3s
- Lighthouse Score: 95+ across all categories

## 🚨 Known Limitations

1. **API Rate Limits**: The public Rick and Morty API has rate limits. In production, consider implementing request queuing or caching strategies.

2. **Offline Support**: Currently requires internet connection. Could be enhanced with Service Workers for offline functionality.

3. **Real-time Updates**: Character data is cached for 30 seconds. Not suitable for real-time data scenarios.

4. **Page size cannot be specified directly**: The Rick and Morty API always returns 20 items per page. To support a custom “items-per-page” filter, we need to implement additional logic (client-side slicing and multiple API requests).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

---

**Built with ❤️ using modern React ecosystem tools**
