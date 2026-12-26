# PRODUCT — Dark Magic Studios site (dms)

## Vision
The public face of Dark Magic Studios (davidmorais): a ghost studio that makes developer tools and one wrestling game. The site is a showcase of what it has made.

## What this repository is
A one-page Next.js showcase. It is not a SaaS and has no backend, database, or accounts.

## Target users
1. **Game developers (clients)**: indie studios and teams who need tools, game systems, save formats, designer-facing tooling, or a codebase nobody wants to touch.
2. **Developers**: people who might adopt Hocus (multi-agent harness generator) or follow the studio's work.

## Goals (in priority order)
1. **Brand growth**: make Dark Magic Studios recognisable and credible to game devs and developers.
2. **Lead generation**: visitors reach `hello@darkmagicstudios.com`.
3. **Product awareness**: Hocus live, Vitreus in development, Signum free, Hextab and Pulsebook on the bench.

## Site map
| Route | Purpose |
|---|---|
| `/` | The whole site: studio mark, In release, Our games, In development, contact |
| `/tools/signum` | Free client-side PDF fill-and-sign tool (no upload) |

Retired routes (`/services`, `/products/*`, `/gitmoire`, `/familiars`) redirect to the matching part of `/` in `next.config.ts`.

## Portfolio (source of truth: `lib/products.ts`)
| Product | Group | Status |
|---|---|---|
| Gitmoire | In release | Free, MIT, [gitmoire.dev](https://gitmoire.dev) |
| Hocus | In release | Live |
| Signum | In release | Free tool |
| Dark Magic Themes | In release | Free on the VS Code Marketplace |
| Dark Magic Avatars | In release | Live, MIT, on npm; live builder on the page |
| Booker Blitz | Our games | Steam Early Access, [bookerblitz.com](https://bookerblitz.com) |
| Hextab | In development | Early access soon, [hextab.app](https://hextab.app) |
| Vitreus | In development | Obsidian plugin |
| Pulsebook | In development | Obsidian plugin |

## Analytics events
Sent via `lib/gtag.ts`; naming per spell `ga-event-name`.
| Action | Category | Where |
|---|---|---|
| `nav_click` | navigation | `SiteIndex` links |
| `product_link_click` | products | `ProductLabel` links |
| `copy_command` | products | `CopyCommand` |
| `email_click` | contact | `ContactScene` |

## Design language
Dark "void" backgrounds, "smoke" neutrals, **verdant green** accent (tokens in `app/globals.css`). Font: JetBrains Mono throughout. Tone: confident, quiet, no corporate sludge, honest about status.

## Hard constraints
- **Deadline**: none set yet.
- **Compliance**: GDPR/ePrivacy: Google Analytics must be consent-gated (open task). Owner is based in Portugal; audience includes the EU.
- **Platform**: static-friendly Next.js 16 App Router, pnpm, no database. Keep it fast and small.
- **Quality targets**: performance budget and accessibility target to be defined (open tasks).
- **Irreversible**: brand name and domain `darkmagicstudios.com`; contact `hello@darkmagicstudios.com`.

## Non-goals
Accounts, payments, a CMS, a blog engine (not yet), brochure-site theming for clients.
