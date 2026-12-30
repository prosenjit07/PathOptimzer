# PathOptimzer Frontend

Next.js 14 frontend for PathOptimzer resume builder.

## Setup

```bash
npm install
cp .env.example .env  # fill in values
npm run dev           # starts on http://localhost:3000
```

## Environment Variables

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_API_URL=http://localhost:4000
BASE_URL=http://localhost:3000
```

## API Client

Use `lib/api.ts` to call the backend:

```typescript
import { useAuth } from "@clerk/nextjs";
import { resumeApi, aiApi } from "@/lib/api";

const { getToken } = useAuth();
const token = await getToken();

// List resumes
const resumes = await resumeApi.list(token);

// Generate AI summary
const summaries = await aiApi.generateSummary(token, "Software Engineer");
```

## Scripts

```bash
npm run dev       # Development server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
```
