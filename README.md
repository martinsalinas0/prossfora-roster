# Prossfora Roster — Frontend

The frontend of the **Prossfora Roster** platform, built with [Next.js 16](https://nextjs.org), [React 19](https://react.dev), and [Tailwind CSS 4](https://tailwindcss.com). It provides the user interface for job collaboration features. It currently runs on built-in mock data; connecting it to the [Roster backend](https://github.com/martinsalinas0/roster-backend) is the next step.

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Features

- Jobs, schedule, quotes, invoices, payments and people for admins
- Employee, contractor and customer portals
- Responsive layout across mobile and desktop

## Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/martinsalinas0/prossfora-roster.git
cd prossfora-roster
npm install
npm run dev
```

The app runs at http://localhost:3000.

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
