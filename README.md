# Prossfora

Prossfora helps service businesses manage jobs, contractors and payments in one place, from the first job request through scheduling, quotes and invoices.

This repository is the web frontend. It currently runs on built-in sample data, so changes reset when you reload the page, and sign-in isn't available yet. Connecting it to the [Prossfora backend](https://github.com/martinsalinas0/roster-backend) is the next step.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- Vitest

## Features

- **Admin:** jobs, schedule, quotes, customer and contractor invoices, payments, and people
- **Employee portal:** submit job requests and follow the jobs and quotes you created
- **Contractor portal:** see assigned jobs and submitted invoices
- **Customer portal:** see jobs, quotes, invoices and balance due

## Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/martinsalinas0/prossfora-roster.git
cd prossfora-roster
npm install
npm run dev
```

The app runs at http://localhost:3000. Open http://localhost:3000/home to choose a portal.

## Environment variables

None are needed yet. Once the backend is connected, create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Point `NEXT_PUBLIC_API_URL` at wherever the backend is running.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Build for production         |
| `npm start`     | Serve the production build   |
| `npm run lint`  | Run ESLint                   |
| `npm test`      | Run the unit tests           |

## License

MIT

## Author

[martinsalinas0](https://github.com/martinsalinas0)
