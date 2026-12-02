# Stanford BIOME

Next.js (App Router) + Tailwind CSS v4 + Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All content lives in `src/data/`. No JSX needs to change.

| File | What it controls |
| --- | --- |
| `site.ts` | Join link (`joinUrl`), contact email, socials, nav, headline |
| `programs.ts` | The two tracks (Shark Tank student incubator, Workshop Track), Speaker Series, Shark Tank phases, "what we do" pillars, FAQ (draft answers) |
| `team.ts` | President, executive board, advisors (photo, bio, links are optional) |
| `events.ts` | Events listed by hand (empty for now), used until Google Calendar is connected, and the "schedule coming soon" text |

Team photos go in `public/team/`. Club photos and the logo are in `public/images/`
(photo alt text is in `src/components/Photos.tsx`). The startup-facing copy is in
`HostEvent` and `StartupsBand` in `src/components/Sections.tsx`.

## Google Calendar, email signups, track ideas

Copy `.env.example` to `.env.local` and fill it in. The file explains each value.
Until then the calendar shows "schedule coming soon", and signups are
accepted only in development (they are logged, not stored).

## Design tokens

Colors, fonts, and shared classes (`.wrap`, `.eyebrow`, `.display`, `.glass`)
are defined in `src/app/globals.css`.
