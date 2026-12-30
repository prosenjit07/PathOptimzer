# PathOptimzer Backend

Standalone Express API for PathOptimzer resume builder.

## Setup

```bash
npm install
cp .env.example .env  # fill in values
npm run dev           # starts on http://localhost:4000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/resumes` | Create resume |
| GET | `/api/resumes` | List user resumes |
| GET | `/api/resumes/:id` | Get resume |
| PUT | `/api/resumes/:id` | Update resume |
| DELETE | `/api/resumes/:id` | Delete resume |
| POST | `/api/resumes/ats` | Create ATS resume |
| GET | `/api/resumes/ats` | List ATS resumes |
| GET | `/api/resumes/ats/:id` | Get ATS resume |
| PUT | `/api/resumes/ats/:id` | Update ATS resume |
| POST | `/api/ai/summary` | Generate AI summary |
| POST | `/api/ai/education` | Generate education description |
| POST | `/api/ai/experience` | Generate experience description |
| POST | `/api/email/send` | Send single email |
| POST | `/api/email/batch` | Batch send from Google Sheet |
| GET | `/api/email/contacts` | Get contacts from sheet |

## Auth

All endpoints (except `/health`) require `Authorization: Bearer <clerk_token>` header.
