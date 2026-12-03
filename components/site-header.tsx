"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Close, Menu } from "./icons";

// Root-relative anchors so the header still works from /privacy-policy, /faq, etc.
const links = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#missions", label: "Missions" },
  { href: "/#languages", label: "Languages" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 pt-3 sm:pt-4">
      <div className="container-page">
        <div className="rounded-5xl border border-line/80 bg-bg/85 px-4 shadow-sm backdrop-blur-md sm:px-5">
          <div className="flex h-16 items-center justify-between gap-4">
            <a
              href="/#top"
              className="flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-offset-4"
              aria-label="MacaoAI home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo-owl.svg"
                alt=""
                width={42}
                height={35}
                className="h-9 w-auto"
                aria-hidden="true"
              />
              <span className="font-display text-[22px] font-bold tracking-[-0.02em] text-brown">
                MacaoA<span className="text-sky">i</span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex rounded-full px-4 py-2 text-[15px] font-medium text-brown-80 transition-colors hover:bg-brown/5 hover:text-brown"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="/#download"
                className="btn btn-brown hidden h-11 px-5 py-0 text-[15px] sm:inline-flex"
              >
                Start free
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-brown transition-colors hover:bg-brown/5 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? (
                  <Close className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <div
            id="mobile-nav"
            hidden={!open}
            className="border-t border-line/70 pb-4 pt-2 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-3 py-3.5 text-[15px] font-medium text-brown-80 transition-colors hover:bg-brown/5 hover:text-brown"
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4 text-brown-60" />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="/#download"
                onClick={() => setOpen(false)}
                className="btn btn-brown mt-3 w-full"
              >
                Start free
                <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
