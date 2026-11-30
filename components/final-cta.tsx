import { ArrowRight, Check } from "./icons";

const assurances = ["Free to start", "No credit card", "Android 7.0 and newer"];

// No Play Store listing yet: point at the shared build folder until it ships.
const APP_DOWNLOAD_URL =
  "https://drive.google.com/drive/folders/1KP5S5Tz6LfRE7uN5G0Ezn4PrqnNqLHgZ";

export function FinalCta() {
  return (
    <section id="download" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-4xl bg-cta px-6 py-12 shadow-xl sm:px-10 lg:px-16 lg:py-16">
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />
            <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/[0.04]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/deco-stars.svg"
              alt=""
              width={220}
              height={160}
              className="absolute bottom-8 right-8 w-32 opacity-70 sm:w-40"
            />
          </div>

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Ready when you are
              </p>
              <h2 className="mt-4 font-display text-display-md font-bold text-cream">
                Your first conversation starts tonight.
              </h2>
              <p className="mt-4 max-w-lg text-[16px] leading-[1.7] text-cream/75">
                Six minutes, one microphone, zero judgment. Macao will pick up exactly
                where you leave off — tonight, tomorrow, or three weeks from now.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={APP_DOWNLOAD_URL}
                  className="btn btn-primary w-full sm:w-auto"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Download for Android
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#languages"
                  className="btn w-full border border-white/25 bg-white/5 text-cream hover:border-white/40 hover:bg-white/10 sm:w-auto"
                >
                  Browse the languages
                </a>
              </div>

              <p className="mt-3 text-[12px] leading-relaxed text-cream/70">
                Opens a shared Google Drive folder with the Android build. The Play
                Store listing is on the way.
              </p>

              <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                {assurances.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-1.5 text-[13px] font-medium text-cream/80"
                  >
                    <Check className="h-4 w-4 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-cream">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/logo-owl.svg"
                    alt=""
                    width={38}
                    height={32}
                    className="h-9 w-auto"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="font-display text-[17px] font-semibold text-cream">
                    MacaoAI for Android
                  </p>
                  <p className="text-[11px] font-medium text-cream/75">
                    20 languages · voice-first
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[12px] text-cream/75">Speaking practice</dt>
                  <dd className="text-[12px] font-semibold text-cream">
                    Every session
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[12px] text-cream/75">Missions</dt>
                  <dd className="text-[12px] font-semibold text-cream">
                    Airport · Hotel · Pharmacy
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[12px] text-cream/75">Progress</dt>
                  <dd className="text-[12px] font-semibold text-cream">CEFR A1–C2</dd>
                </div>
              </dl>

              <p className="mt-5 text-[11px] leading-relaxed text-cream/70">
                Also on your phone: slow-mode audio, streak freezes and checkpoints
                that survive a closed app.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
