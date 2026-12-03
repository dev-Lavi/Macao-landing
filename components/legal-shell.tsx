import type { ReactNode } from "react";
import { legalPages, site } from "@/lib/site";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type LegalShellProps = {
  title: string;
  description: string;
  eyebrow?: string;
  /** Slug of the current page, used to highlight it in the side navigation. */
  current?: string;
  /** Show the "last updated" date. Legal pages always pass it. */
  showLastUpdated?: boolean;
  children: ReactNode;
};

const groups = [
  { title: "Legal", pages: legalPages.filter((page) => page.group === "legal") },
  { title: "Support", pages: legalPages.filter((page) => page.group === "support") },
];

export function LegalShell({
  title,
  description,
  eyebrow = "MacaoAI",
  current,
  showLastUpdated = true,
  children,
}: LegalShellProps) {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main" className="pb-16 sm:pb-20">
        <div className="container-page">
          <div className="max-w-3xl pt-10 sm:pt-14">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 font-display text-display-lg font-bold text-brown">{title}</h1>
            <p className="mt-4 text-[16px] leading-[1.7] text-brown-80">{description}</p>
            {showLastUpdated ? (
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-brown-60">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                  Last updated{" "}
                  <time dateTime={site.lastUpdated.iso} className="font-semibold text-brown">
                    {site.lastUpdated.label}
                  </time>
                </span>
                <span>Applies to the {site.appName} Android app and this website.</span>
              </p>
            ) : null}
          </div>

          <div className="mt-10 grid gap-10 border-t border-line pt-10 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-14">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav
                aria-label="Legal and support pages"
                className="rounded-3xl border border-line bg-surface/70 p-4 shadow-xs"
              >
                {groups.map((group, index) => (
                  <div key={group.title} className={index > 0 ? "mt-5 border-t border-line pt-4" : ""}>
                    <h2 className="px-3 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                      {group.title}
                    </h2>
                    <ul className="mt-2 space-y-0.5">
                      {group.pages.map((page) => {
                        const active = page.slug === current;
                        return (
                          <li key={page.slug}>
                            <a
                              href={page.href}
                              aria-current={active ? "page" : undefined}
                              className={
                                active
                                  ? "flex items-center justify-between gap-2 rounded-xl bg-brown px-3 py-2 text-[13.5px] font-semibold text-white"
                                  : "flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-[13.5px] font-medium text-brown-80 transition-colors hover:bg-brown/5 hover:text-brown"
                              }
                            >
                              {page.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </nav>

              <div className="mt-4 rounded-3xl border border-line bg-cream/70 p-5">
                <p className="font-display text-[14px] font-semibold text-brown">
                  Still not clear?
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-brown-60">
                  A human reads every message — usually within two business days.
                </p>
                <a
                  href={`mailto:${site.supportEmail}`}
                  className="mt-3 inline-block break-all text-[13px] font-semibold text-orange underline underline-offset-2 hover:text-orange-600"
                >
                  {site.supportEmail}
                </a>
              </div>
            </aside>

            <article className="legal-prose min-w-0">{children}</article>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
