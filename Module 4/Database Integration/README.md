# Database Integration — Prisma + PostgreSQL

## Setup

1. Install Node.js and PostgreSQL.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set a private PostgreSQL connection string in `DATABASE_URL`.
4. Create the database named in that URL.
5. Apply the committed migration and generate Prisma Client:

```bash
npm run prisma:deploy
npm run prisma:generate
npm start
```

For local schema development, use `npx prisma migrate dev --name add_community_models` instead of `db push`. Never commit `.env` or real credentials.

## Repository boundary

Prisma is imported only by `src/db/prisma.js` and repository modules. Services and controllers depend on the existing async application contract, not Prisma delegates or error codes.

## Data model

Users own posts and comments, vote on posts, and follow other users. Posts can have tags through the explicit PostTag join table. Foreign keys use deliberate cascading deletion. Votes, follows, and post-tag associations have composite uniqueness/primary-key rules.

## Safe local reset

For a disposable local database only, back up anything important first, then use:

```bash
npx prisma migrate reset
```

This drops and recreates the development schema. Do not run it against production data.
