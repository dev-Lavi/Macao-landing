import { ArrowRight, Check } from "./icons";

const assurances = ["Free to start", "No credit card", "Android 7.0+"];

const stats = [
  { value: "20", label: "languages with native script" },
  { value: "15", label: "conversation topics" },
  { value: "A1–C2", label: "CEFR progress tracking" },
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-hero pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16"
      aria-labelledby="hero-title"
    >
      {/* Decorative field */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/deco-blob.svg"
          alt=""
          width={520}
          height={520}
          className="absolute -right-32 -top-40 w-[520px] opacity-70 sm:w-[620px]"
        />
        <div className="absolute -left-24 top-1/3 h-56 w-56 rounded-full bg-brown/[0.04]" />
        <div className="absolute bottom-10 right-[38%] hidden h-24 w-24 rounded-full border border-brown/10 lg:block" />
      </div>

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-16">
          {/* Copy */}
          <div className="animate-rise">
            <p className="eyebrow">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              </span>
              Voice-first language learning
            </p>

            <h1
              id="hero-title"
              className="mt-5 font-display text-display-xl font-bold text-brown"
            >
              Speak a new language{" "}
              <span className="relative inline-block text-orange">
                before you land.
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/deco-squiggle.svg"
                  alt=""
                  width={220}
                  height={24}
                  className="absolute -bottom-2 left-0 h-auto w-[74%] opacity-80 sm:-bottom-3"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-brown-80 sm:text-lg">
              Chat out loud with Macao, your AI owl tutor, in 20 languages. Real
              conversations, gentle corrections, and travel missions that prepare you
              for the moment it actually matters.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#download" className="btn btn-primary w-full sm:w-auto">
                Start speaking free
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#how-it-works" className="btn btn-ghost w-full sm:w-auto">
                See how it works
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              {assurances.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-[13px] font-medium text-brown-80"
                >
                  <Check className="h-4 w-4 text-success" />
                  {item}
                </li>
              ))}
            </ul>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-line/80 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-bold leading-none text-brown sm:text-[28px]">
                      {stat.value}
                    </span>
                    <span className="mt-1.5 block text-[11px] font-medium leading-snug text-brown-80 sm:text-xs">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] bg-gradient-to-br from-[#EFE3D7]/80 to-transparent" />
            <div className="relative overflow-hidden rounded-4xl border border-line bg-[#FBF3EA] shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-owl.png"
                alt="Macao, the MacaoAI owl mascot, wearing blue headphones and speaking"
                width={1024}
                height={1024}
                className="h-auto w-full"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            {/* Tutor chip */}
            <div className="absolute -left-2 top-6 flex items-center gap-2.5 rounded-full border border-line bg-white/95 py-2 pl-2 pr-4 shadow-md backdrop-blur sm:-left-5">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F1E1BE]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/logo-owl.svg"
                  alt=""
                  width={30}
                  height={25}
                  className="h-7 w-auto"
                  aria-hidden="true"
                />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[13px] font-semibold text-brown">
                  Macao
                </span>
                <span className="flex items-center gap-1 text-[10px] font-medium text-brown-80">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  AI tutor · online
                </span>
              </span>
            </div>

            {/* Score chip */}
            <div className="absolute -bottom-4 right-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lg sm:right-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                Pronunciation
              </p>
              <p className="mt-1 flex items-baseline gap-1 font-display text-2xl font-bold leading-none text-brown">
                94
                <span className="text-[11px] font-semibold text-success">+12 XP</span>
              </p>
              <div className="mt-2 h-1.5 w-28 overflow-hidden rounded-full bg-sand">
                <span className="block h-full w-[94%] rounded-full bg-gradient-to-r from-[#FF7B42] to-[#FFA949]" />
              </div>
            </div>

            {/* Streak chip */}
            <div className="absolute -right-2 top-[42%] hidden items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2 shadow-md sm:flex">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/icon-fire.svg" alt="" width={22} height={22} aria-hidden="true" />
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-bold text-brown">
                  12 days
                </span>
                <span className="block text-[9px] font-semibold uppercase tracking-[0.1em] text-brown-60">
                  streak
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
