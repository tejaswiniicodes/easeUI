# EaseUI

A modern React UI component library with GSAP-powered animations, 25+ components, forms system, and beautiful documentation.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## Features

- **25+ Components** — Button, Card, Input, Modal, Navbar, Badge, Avatar, Tooltip, Dropdown, Tabs, Accordion, Alert, Toast, Progress, Skeleton, Select, Checkbox, Radio, Switch, Pagination, Breadcrumb, Drawer, Table, EmptyState, StatCard
- **8 GSAP Animations** — FadeIn, SlideIn, ScaleIn, Reveal, Stagger, Magnetic, Tilt, HoverCard
- **Forms System** — Form, FormField, FormMessage, FormDescription with 6 demo forms
- **Dark Mode** — Full dark mode support with CSS custom properties
- **TypeScript** — Complete type definitions for all components
- **Tailwind CSS** — Style with utility classes, no extra CSS bundles

## Installation

```bash
npm install easeui
```

## Usage

```tsx
import { Button, Card, Input } from "easeui";
import "easeui/style.css";

function App() {
  return (
    <Card>
      <Input placeholder="Enter your name" />
      <Button>Submit</Button>
    </Card>
  );
}
```

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build library
npm run build

# Build docs site
npm run build:docs
```

## Documentation

Visit [easeui.vercel.app](https://easeui.vercel.app) for the full documentation with live demos.

## License

MIT
