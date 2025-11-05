# MeetingMate AI

MeetingMate AI is a voice-first meeting assistant that helps teams run structured conversations with AI personas, capture transcripts, and generate rich summaries.

## Tech Stack
- Next.js 14 App Router with React, Tailwind CSS, and shadcn UI primitives.
- Supabase Postgres with pgvector for meeting storage and retrieval.
- LiveKit Cloud for low-latency voice rooms.
- OpenAI Realtime for live transcription and responses, OpenAI Chat for summaries.
- Upstash Redis queues for background jobs.
- Integrations with Notion and Resend for exports.

## Getting Started
1. Install dependencies
   ```bash
   pnpm install
   ```
2. Copy environment variables
   ```bash
   cp .env.example .env.local
   ```
3. Run database migrations
   ```bash
   pnpm prisma:migrate
   ```
4. Start the dev server
   ```bash
   pnpm dev
   ```

## Tests
- Unit tests (Vitest)
  ```bash
  pnpm test
  ```
- E2E tests (Playwright)
  ```bash
  pnpm test:e2e
  ```

## Scripts
- `pnpm prisma:generate` – regenerate Prisma client
- `pnpm prisma:migrate` – run migrations locally
- `pnpm dev` – start Next.js dev server
- `pnpm test` – run unit tests
- `pnpm test:e2e` – run Playwright tests

## Project Structure
```
app/
  api/...
  dashboard/
  meetings/[id]/
components/
lib/
prisma/
scripts/
tests/
```
