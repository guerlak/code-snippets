# The Snippets Place 🚀

A high-end, premium code snippet manager built with the latest Next.js features, focusing on exceptional UI/UX and seamless data management.

## ✨ Features

- **Premium UI/UX**: A state-of-the-art dark theme featuring glassmorphism, smooth micro-interactions, and dynamic hover effects.
- **Snippet Management**: Full CRUD capabilities—Create, Read, Update, and Delete code snippets with ease.
- **Smart Form States**: Integrated `useFormStatus` to provide real-time loading feedback on submissions, preventing duplicate entries.
- **Custom 404 Experience**: A tailored "Not Found" page specifically for missing or invalid snippet requests.
- **Modern Gradients**: Leverages Tailwind v4's new `bg-linear` syntax for sophisticated visual depth.
- **Responsive Design**: Fluid grid layout that adapts perfectly from mobile to ultra-wide displays.

## 🛠️ Technical Stack

- **Framework**: [Next.js 16+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Database**: [Turso (SQLite)](https://turso.tech/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **State Management**: React Server Components & Server Actions

## 🚀 Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Database Management

This project uses Drizzle for schema management:

- `npm run db:generate`: Generate migrations.
- `npm run db:push`: Push changes to the database.
- `npm run db:studio`: Explore your data visually.
