# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Fusion UI** is a live streaming aggregation platform that unifies content from multiple streaming services including Twitch, Douyu, Huya, and TikTok. The platform enables users to:

- Watch live streams from multiple platforms in one place
- Follow streamers across different platforms
- Set up live stream notifications for favorite creators
- Discover content from various streaming ecosystems

This centralized approach eliminates the need to switch between multiple streaming platforms, providing a seamless viewing experience.

### Authentication Requirements

The platform requires user authentication for access. Only the following pages are publicly accessible:
- Landing page
- Login page
- Registration page

All other features and content require users to be logged in.

## Development Commands

```bash
# Development
pnpm dev          # Start dev server at http://localhost:3000

# Production
pnpm build        # Build for production
pnpm start        # Start production server

# Code Quality
pnpm lint         # Run Biome linter checks
pnpm format       # Format code with Biome
```

**Package Manager**: This project uses `pnpm`, not npm or yarn.

## Tech Stack

- **Next.js 16.1.1** with App Router
- **React 19.2.3** with React Compiler enabled (experimental optimization)
- **TypeScript 5** with strict mode
- **Tailwind CSS v4** with inline `@theme` configuration
- **shadcn/ui** components (New York style)
- **Biome** for linting and formatting (replaces ESLint + Prettier)

## Architecture

### React Server Components (RSC)

This project uses React Server Components by default. Components are server components unless marked with `"use client"`. The React Compiler is enabled in `next.config.ts` for automatic optimization.

### Styling System

- **Tailwind v4** with CSS-first configuration in `app/globals.css`
- **OKLCH color space** for better color perception across light/dark modes
- **CSS variables** for theming (defined in `:root` and `.dark`)
- Custom dark mode variant: `@custom-variant dark (&:is(.dark *))`
- Animations via `tw-animate-css`
- Fonts: Geist Sans and Geist Mono (loaded via `next/font`)

### Component Structure

- **shadcn/ui components** in `components/ui/`
- Built on **Radix UI primitives** for accessibility
- **Class Variance Authority (CVA)** for component variants
- **Composable pattern** using `asChild` prop from `@radix-ui/react-slot`
- Path alias `@/*` maps to project root

### Adding shadcn/ui Components

Use the shadcn CLI to add new components:
```bash
npx shadcn@latest add [component-name]
```

Components are added to `components/ui/` with full customization support.

## Key Files

- `app/layout.tsx` - Root layout with font configuration
- `app/globals.css` - Global styles, Tailwind config, and theme variables
- `components.json` - shadcn/ui configuration
- `lib/utils.ts` - Utility functions (includes `cn()` for class merging)
- `next.config.ts` - Next.js config with React Compiler enabled
- `biome.json` - Biome linter/formatter configuration

## Theming

Theme colors are defined as CSS variables in `app/globals.css` using OKLCH color space. To modify colors, update the CSS variables in `:root` (light mode) and `.dark` (dark mode). The `--radius` variable controls border radius globally.