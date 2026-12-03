import { legalLinks, site, supportLinks } from "@/lib/site";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#missions", label: "Situation missions" },
      { href: "/#languages", label: "Languages" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/#download", label: "Get the app" },
      { href: "/#features", label: "AI voice tutor" },
      { href: "/#analytics-title", label: "Fluency tracking" },
      { href: "/#languages", label: "Right-to-left support" },
    ],
  },
  { title: "Support", links: supportLinks },
  { title: "Legal", links: legalLinks },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-page py-12 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/#top" className="inline-flex items-center gap-2.5" aria-label="MacaoAI home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo-owl.svg"
                alt=""
                width={40}
                height={33}
                className="h-8 w-auto"
                aria-hidden="true"
              />
              <span className="font-display text-[21px] font-bold tracking-[-0.02em] text-brown">
                MacaoA<span className="text-sky">i</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-brown-80">
              A voice-first language tutor for people who would rather speak than tap.
              Twenty languages, one patient owl.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[12px] font-medium text-brown-60">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EAF6EF]">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              Built for Android 7.0 and newer
            </p>
            <a
              href={`mailto:${site.supportEmail}`}
              className="mt-3 inline-block break-all text-[12px] font-medium text-brown-60 underline underline-offset-2 transition-colors hover:text-brown"
            >
              {site.supportEmail}
            </a>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-brown">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <a
                      href={link.href}
                      className="text-[14px] text-brown-80 transition-colors hover:text-brown"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-brown-60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MacaoAI. All rights reserved.</p>
          <p>Made for learners who&apos;d rather speak.</p>
        </div>
      </div>
    </footer>
  );
}
