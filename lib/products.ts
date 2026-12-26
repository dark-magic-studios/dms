export type ProductLink = {
  label: string;
  href: string;
  external: boolean;
};

export type Product = {
  slug: string;
  name: string;
  logo: string;
  /** What it is, as it would read on a museum label. */
  kind: string;
  description: string;
  status: string;
  links: ProductLink[];
  /** Shell command worth copying, when there is one. */
  command?: string;
  /** Released logos resolve fully. Unfinished ones stop partway. */
  solidity: number;
  /** Skip pixels darker than this when the logo sits on an opaque tile. */
  threshold: number;
};

export const GITMOIRE: Product = {
  slug: "gitmoire",
  name: "Gitmoire",
  logo: "/logos/gitmoire.webp",
  kind: "Desktop Git client",
  description:
    "A native Git client written in Rust. It opens in milliseconds and scrolls through 100k commits without complaint. No telemetry and no account.",
  status: "Free, MIT. macOS, Windows, Linux.",
  links: [
    { label: "gitmoire.dev", href: "https://gitmoire.dev", external: true },
    {
      label: "Releases on GitHub",
      href: "https://github.com/dark-magic-studios/gitmoire-releases",
      external: true,
    },
  ],
  solidity: 1,
  threshold: 0,
};

export const HOCUS: Product = {
  slug: "hocus",
  name: "Hocus",
  logo: "/logos/hocus.webp",
  kind: "Multi-agent harness generator",
  description:
    "Write an agent persona once. Hocus compiles it into the native format of Claude Code, Codex, Cursor, Copilot and the rest.",
  status: "Live, MIT.",
  links: [
    {
      label: "Hocus on GitHub",
      href: "https://github.com/dark-magic-studios/hocus",
      external: true,
    },
  ],
  command: "npm i -g @darkmagicstudios/hocus",
  solidity: 1,
  threshold: 0,
};

export const SIGNUM: Product = {
  slug: "signum",
  name: "Signum",
  logo: "/logos/signum.svg",
  kind: "PDF signing, in the browser",
  description:
    "Fill in a PDF, sign it, export it. The file never leaves your tab, so there is nothing for us to lose.",
  status: "Free. Runs in your browser.",
  links: [{ label: "Open Signum", href: "/tools/signum", external: false }],
  solidity: 1,
  threshold: 0,
};

export const DARK_MAGIC_THEMES: Product = {
  slug: "dark-magic-themes",
  name: "Dark Magic Themes",
  logo: "/logos/dark-magic-themes.webp",
  kind: "Colour themes for VS Code",
  description:
    "Nine themes for people who look at code all day. Pick one and this room changes with it.",
  status: "Free.",
  links: [
    {
      label: "VS Code Marketplace",
      href: "https://marketplace.visualstudio.com/items?itemName=DavidMorais.dark-magic-themes",
      external: true,
    },
    {
      label: "Open VSX",
      href: "https://open-vsx.org/extension/DavidMorais/dark-magic-themes",
      external: true,
    },
    {
      label: "Source on GitHub",
      href: "https://github.com/davidsmorais/dark-magic-themes",
      external: true,
    },
  ],
  solidity: 1,
  threshold: 0.28,
};

export const BOOKER_BLITZ: Product = {
  slug: "booker-blitz",
  name: "Booker Blitz",
  logo: "/logos/booker-blitz.webp",
  kind: "Wrestling promotion sim",
  description:
    "You run the company. Book the card, keep the roster happy, then stand at Gorilla Position and call the match while it happens.",
  status: "Out now in Steam Early Access.",
  links: [
    { label: "bookerblitz.com", href: "https://bookerblitz.com", external: true },
    {
      label: "Get it on Steam",
      href: "https://store.steampowered.com/app/4430890/",
      external: true,
    },
  ],
  solidity: 1,
  threshold: 0.16,
};

export const HEXTAB: Product = {
  slug: "hextab",
  name: "Hextab",
  logo: "/logos/hextab.webp",
  kind: "Backoffice for indie developers",
  description:
    "Changelog, public roadmap and player feedback in one place, with widgets for bug reports and a Steam connection if your game lives there.",
  status: "Early access soon.",
  links: [{ label: "hextab.app", href: "https://hextab.app", external: true }],
  solidity: 0.62,
  threshold: 0.16,
};

export const VITREUS: Product = {
  slug: "vitreus",
  name: "Vitreus",
  logo: "/logos/vitreus.webp",
  kind: "Obsidian plugin",
  description:
    "Tasks, planning and journaling with an AI assistant that works on your own Markdown files, using your own keys.",
  status: "In development.",
  links: [],
  solidity: 0.5,
  threshold: 0.12,
};

export const PULSEBOOK: Product = {
  slug: "pulsebook",
  name: "Pulsebook",
  logo: "/logos/pulsebook.webp",
  kind: "Obsidian plugin",
  description: "A mood and habit journal. One tap a day, kept in your vault.",
  status: "In development.",
  links: [],
  solidity: 0.66,
  threshold: 0,
};

export const DARK_MAGIC_AVATARS: Product = {
  slug: "dark-magic-avatars",
  name: "Dark Magic Avatars",
  logo: "/logos/dark-magic-avatars.png",
  kind: "Wizard avatars for React",
  description:
    "A tiny wizard for every user, bot and agent. Six bodies, hats, eyes, mouths, staffs and capes, each in its own colour, four classes, and a vector or 8-bit style. Build yours opposite.",
  status: "Live, MIT. On npm as dark-magic-avatars.",
  links: [
    {
      label: "Source on GitHub",
      href: "https://github.com/davidsmorais/dark-magic-avatars",
      external: true,
    },
    {
      label: "dark-magic-avatars on npm",
      href: "https://www.npmjs.com/package/dark-magic-avatars",
      external: true,
    },
  ],
  command: "npm i dark-magic-avatars",
  solidity: 1,
  threshold: 0,
};

export const PRODUCT_GROUPS = [
  { label: "In release", products: [GITMOIRE, HOCUS, SIGNUM, DARK_MAGIC_THEMES, DARK_MAGIC_AVATARS] },
  { label: "Our games", products: [BOOKER_BLITZ] },
  { label: "In development", products: [HEXTAB, VITREUS, PULSEBOOK] },
];
