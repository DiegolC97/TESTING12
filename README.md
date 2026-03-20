# TESTEST

A modern Next.js application built with TypeScript and Tailwind CSS.

## Description

TESTEST is a production-ready boilerplate project that demonstrates best practices for building scalable web applications with Next.js 14, TypeScript, and Tailwind CSS. The project includes a clean architecture, modern tooling, and optimized configurations for both development and production environments.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript configuration
- ✅ Tailwind CSS with custom configuration
- ✅ ESLint and Prettier setup
- ✅ Path aliases (`@/*`)
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Production-ready build configuration

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
├── src/
│   ├── app/                 # App Router pages
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/          # Reusable components
│   │   └── ui/
│   │       └── Button.tsx
│   └── lib/                 # Utility functions
│       └── utils.ts
├── public/                  # Static assets
├── .eslintrc.json          # ESLint configuration
├── .prettierrc             # Prettier configuration
├── .gitignore              # Git ignore rules
├── next.config.js          # Next.js configuration
├── package.json            # Dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Configuration

### ESLint & Prettier

The project comes with pre-configured ESLint and Prettier settings for consistent code quality and formatting. Run `npm run lint:fix` to automatically fix most issues.

### Tailwind CSS

Tailwind is configured with:
- Custom color variables
- Dark mode support
- Optimized for the `src/` directory structure

### TypeScript

TypeScript is configured with:
- Strict mode enabled
- Path aliases (`@/*` maps to `src/*`)
- Next.js optimizations

## Deployment

The project is ready for deployment on platforms like:

- [Vercel](https://vercel.com/) (recommended for Next.js)
- [Netlify](https://netlify.com/)
- [Railway](https://railway.app/)
- Any Node.js hosting platform

### Build for Production

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.