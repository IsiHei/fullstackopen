# Blog app (part 14)

Deployed app: (add the link here)

1. `npm install`
2. Copy `.env.example` to `.env.local` and put your own database address in it
3. `npx drizzle-kit migrate`
4. `npm run dev`

The tests are run with `npm run test:e2e`. Use a separate test database because the tests empty it.
