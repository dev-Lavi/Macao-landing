/**
 * Single source of truth for the public site identity.
 *
 * ⚠️ PLACEHOLDERS TO CONFIRM BEFORE PUBLISHING — see `TODO` markers below.
 * Everything here is also used by the Android app's Settings screen, so change
 * it in one place only.
 */

export const site = {
  appName: "MacaoAI",
  /** Individual developer publishing the app. Replace with a registered company name if one exists. */
  developer: "Lavi Sharma",
  /** TODO(confirm): must be the exact origin the site is deployed to — Play Console will be given `${website}/privacy-policy`. */
  website: "https://macaoai.app",
  /** TODO(confirm): a dedicated mailbox (e.g. support@macaoai.app) is strongly preferred over a personal address for a Play listing. */
  supportEmail: "lavipandit123@gmail.com",
  /** TODO(confirm): Play Console developer country. Used for governing law and data-protection references. */
  country: "India",
  minAge: 13,
  /** Bump this whenever any legal page changes; every legal page renders it. */
  lastUpdated: { iso: "2026-12-03", label: "3 December 2026" },
} as const;

export type LegalPageGroup = "legal" | "support";

export type LegalPage = {
  slug: string;
  href: string;
  label: string;
  group: LegalPageGroup;
  blurb: string;
};

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    href: "/privacy-policy",
    label: "Privacy Policy",
    group: "legal",
    blurb: "What we collect, why, who we share it with and how to get it deleted.",
  },
  {
    slug: "terms-and-conditions",
    href: "/terms-and-conditions",
    label: "Terms & Conditions",
    group: "legal",
    blurb: "The agreement between you and MacaoAI.",
  },
  {
    slug: "delete-account",
    href: "/delete-account",
    label: "Delete Account",
    group: "legal",
    blurb: "Step-by-step account and data deletion, in the app or by email.",
  },
  {
    slug: "community-guidelines",
    href: "/community-guidelines",
    label: "Community Guidelines",
    group: "legal",
    blurb: "How learners behave on leaderboards and in conversations.",
  },
  {
    slug: "child-safety-standards",
    href: "/child-safety-standards",
    label: "Child Safety",
    group: "legal",
    blurb: "Our age limit, zero-tolerance policy and reporting route.",
  },
  {
    slug: "contact",
    href: "/contact",
    label: "Contact",
    group: "support",
    blurb: "Support email, a contact form and our response times.",
  },
  {
    slug: "faq",
    href: "/faq",
    label: "FAQ",
    group: "support",
    blurb: "Short answers to the questions we get most.",
  },
  {
    slug: "about",
    href: "/about",
    label: "About",
    group: "support",
    blurb: "Who builds MacaoAI and why it exists.",
  },
];

export function getLegalPage(slug: string): LegalPage {
  const page = legalPages.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Unknown legal page: ${slug}`);
  return page;
}

export const supportLinks = legalPages
  .filter((page) => page.group === "support")
  .map(({ href, label }) => ({ href, label }));

export const legalLinks = legalPages
  .filter((page) => page.group === "legal")
  .map(({ href, label }) => ({ href, label }));

export function mailto(subject: string, body?: string): string {
  const query = new URLSearchParams({ subject });
  if (body) query.set("body", body);
  return `mailto:${site.supportEmail}?${query.toString().replace(/\+/g, "%20")}`;
}
