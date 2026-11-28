// The developer section: its pages, in the order of the side menu. Written
// for people who integrate brig·id or run it; unlike the product pages, it
// links to the specification and the source.

import { SPEC } from "./nav";

export interface DevPage {
  href: string;
  title: string;
  /** One line, on the section's home page. */
  summary: string;
  icon: string;
}

export interface DevGroup {
  /** The heading of the group in the side menu. */
  title: string;
  /** One line, on the section's home page. */
  summary: string;
  pages: DevPage[];
}

export const OVERVIEW: DevPage = {
  href: "/developers/",
  title: "Overview",
  summary: "What brig·id is to a developer, and where to start.",
  icon: "compass-duotone",
};

export const DEV_GROUPS: DevGroup[] = [
  {
    title: "Understand",
    summary: "What a brig·id server is, before any code.",
    pages: [
      {
        href: "/developers/concepts/",
        title: "How it works",
        summary:
          "Accounts, identities, identifiers: what a person has, and what an application ever sees.",
        icon: "lightbulb-duotone",
      },
      {
        href: "/developers/trust/",
        title: "Security and trust",
        summary:
          "What a site can trust of a server, what a server does to protect itself, how to report a flaw.",
        icon: "shield-check-duotone",
      },
    ],
  },
  {
    title: "Add sign-in",
    summary: "Your website or your application, with any brig·id server.",
    pages: [
      {
        href: "/developers/websites/",
        title: "On a website",
        summary:
          "Publish one document, use OpenID Connect, register on no server.",
        icon: "globe-hemisphere-west-duotone",
      },
      {
        href: "/developers/apps/",
        title: "In a desktop or mobile app",
        summary:
          "The same, for an application people install: no secret, the system's browser.",
        icon: "device-mobile-duotone",
      },
      {
        href: "/developers/reference/",
        title: "Reference",
        summary:
          "Endpoints, parameters, the client document, the ID token, the errors.",
        icon: "book-open-text-duotone",
      },
    ],
  },
  {
    title: "Run a server",
    summary: "One page per edition: install it, update it, get it back.",
    pages: [
      {
        href: "/developers/servers/",
        title: "Choose an edition",
        summary:
          "seedling, grove or forest: what each is for, and what every one of them needs.",
        icon: "hard-drives-duotone",
      },
      {
        href: "/developers/servers/seedling/",
        title: "seedling",
        summary:
          "One file on one machine: install, certificate, first administrator, update, back up.",
        icon: "plant-duotone",
      },
      {
        href: "/developers/servers/grove/",
        title: "grove",
        summary:
          "A container with its database copied elsewhere: install, update, restore.",
        icon: "tree-duotone",
      },
      {
        href: "/developers/servers/forest/",
        title: "forest",
        summary:
          "Several nodes on PostgreSQL: with Compose or on Kubernetes, updated without interruption.",
        icon: "tree-evergreen-duotone",
      },
      {
        href: "/developers/servers/operate/",
        title: "Operate it",
        summary:
          "The same for every edition: commands, settings, who signs up, which websites, what to watch.",
        icon: "sliders-horizontal-duotone",
      },
    ],
  },
];

/** Every page of the section, in the order of the side menu. */
export const DEV_PAGES: DevPage[] = [
  OVERVIEW,
  ...DEV_GROUPS.flatMap((group) => group.pages),
];

export const DEMO = "https://demo.brig.id";
export const DEMO_SOURCE = "https://github.com/brig-id/demo";
export const INSTALL =
  "https://github.com/brig-id/server-seedling/blob/main/docs/install.md";
export const RELEASES = "https://github.com/brig-id/server-seedling/releases";
export const GROVE = "https://github.com/brig-id/server-grove";
export const GROVE_RELEASES =
  "https://github.com/brig-id/server-grove/releases";
export const GROVE_RESTORE =
  "https://github.com/brig-id/server-grove/blob/main/docs/restore.md";
export const FOREST = "https://github.com/brig-id/server-forest";
export const FOREST_RELEASES =
  "https://github.com/brig-id/server-forest/releases";
export const FOREST_INSTALL =
  "https://github.com/brig-id/server-forest/blob/main/docs/install.md";
export const OPERATIONS =
  "https://github.com/brig-id/core/blob/main/docs/operations.md";
export const MODEL = `${SPEC}/blob/main/model.md`;
export const PROTOCOL = `${SPEC}/blob/main/protocol.md`;
export const SECURITY_MODEL = `${SPEC}/blob/main/security-model.md`;
export const SECURITY_POLICY =
  "https://github.com/brig-id/server-seedling/security/policy";
