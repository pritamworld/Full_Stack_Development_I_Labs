# ReactJS Context API Example

A [Next.js](https://nextjs.org/) app (App Router) that demonstrates the React Context API.
Requires Node.js 20.9 or later.

## Scripts

- `npm install`: install dependencies
- `npm run dev`: start the development server at http://localhost:3000
- `npm run build`: create a production build
- `npm start`: serve the production build (run `npm run build` first)

## Structure

- `src/app/`: root layout, home page and global styles
- `src/components/`: `App` (the client component entry point), `Home`, `Student`, `UserChild1`
- `src/contexts/`: `StudentContext`, `UserContext`

The context values include functions, and Context only works in Client Components,
so `App.js` is marked `'use client'`.
