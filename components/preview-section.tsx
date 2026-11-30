import { Check, Speaker } from "./icons";
import { PhoneMockup } from "./phone-mockup";
import { Reveal } from "./reveal";

const benefits = [
  "Live transcripts appear while you speak",
  "A 0–100 pronunciation score on every turn",
  "Checkpoints saved to the cloud and your device",
  "Resume mid-conversation, days later",
];

export function PreviewSection() {
  return (
    <section
      className="relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-28"
      aria-labelledby="preview-title"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/deco-rings.svg"
          alt=""
          width={420}
          height={420}
          className="absolute -left-40 top-10 w-[420px] opacity-60"
        />
        <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-white/50" />
      </div>

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              AI Talk
            </p>
            <h2
              id="preview-title"
              className="mt-4 font-display text-display-md font-bold text-brown"
            >
              A conversation partner who never runs out of patience.
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-[1.7] text-brown-80">
              Hold the mic and speak. Macao replies in character with the native
              script, a pronunciation guide and the English meaning — and slows down
              to 0.75× whenever a sentence needs a second listen.
            </p>

            <ul className="mt-7 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#EAF6EF] text-success">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-brown-80">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {["15 topics", "Slow mode", "Native script + romanization"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-[12px] font-semibold text-brown-80"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="mx-auto max-w-[330px]">
                <PhoneMockup />
              </div>

              <div className="absolute -right-1 top-16 hidden w-[190px] rounded-2xl border border-line bg-white p-3.5 shadow-lg xl:block">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-soft text-sky">
                    <Speaker className="h-4 w-4" />
                  </span>
                  <p className="font-display text-[12px] font-semibold text-brown">
                    Tap any phrase
                  </p>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-brown-80">
                  Hear it in a native voice, at normal or slow speed.
                </p>
              </div>

              <div className="absolute -left-2 bottom-12 hidden w-[178px] rounded-2xl border border-line bg-white p-3.5 shadow-lg xl:block">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                  Checkpoint saved
                </p>
                <p className="mt-1 font-display text-[13px] font-semibold text-brown">
                  Turn 7 of 15
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
                  <span className="block h-full w-[46%] rounded-full bg-gradient-to-r from-purple to-purple-deep" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
