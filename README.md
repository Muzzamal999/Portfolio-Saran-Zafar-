# Saran Zafar Portfolio

Personal portfolio website for Saran Zafar — Full Stack Developer specializing in web, mobile, and desktop application development.

## Tech Stack

- **Framework:** React 18 + Vite
- **Routing:** Wouter (lightweight router)
- **Styling:** Tailwind CSS
- **State Management:** React Query (@tanstack/react-query)
- **Icons:** Lucide React
- **Build Tool:** TypeScript + Vite

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, Stats, Projects preview, Testimonials, Social links |
| `/about` | About — Personal information and background |
| `/projects` | Projects — Portfolio showcase with filtering |
| `/services` | Services — Development services offered |
| `/blog` | Blog — Development articles and guides |
| `/contact` | Contact — Get in touch |

## Components

- **Navbar** — Responsive navigation with active section highlighting
- **Hero** — Landing section with profile introduction
- **HomeStatsCards** — Key statistics display
- **Projects** — Project portfolio grid with category filters
- **Testimonials** — Client/testimonial section
- **SocialMedia** — Social media links section
- **About / Contact / Footer** — Page-specific sections

### UI Components

- `Button` — Reusable button with variants
- `Card` — Card container component
- `Toast / Toaster` — Notification toast system
- `Tooltip` — Tooltip provider

### Hooks

- `use-mobile` — Mobile device detection
- `use-toast` — Toast notification hook

## Setup & Run

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
```

Production build output is in the `dist/` folder.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Toast, etc.)
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Projects.tsx
│   └── ...
├── pages/              # Route components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Services.tsx
│   ├── Blog.tsx
│   └── Contact.tsx
├── hooks/              # Custom React hooks
├── lib/                # Utilities
├── App.tsx             # Root component with routing
└── main.tsx            # Entry point
```

## Development Notes

- Uses path aliases (`@/` for `src/`) configured in `tsconfig.json` and `vite.config.ts`
- Tailwind CSS for styling
- React Query for data fetching (if needed in future)
- Toast notifications via custom hook system
