<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design tokens

Colors, text sizes, corners and widths are tokens in `app/globals.css` (the `@theme` block). Use `text-brand`, `bg-brand-tint`, `border-line`, `text-caption`, `rounded-card`, `max-w-site`, never hex or px values in brackets. Need a new value? Add a token there first. Client stores keep their own palette (`components/store`).
