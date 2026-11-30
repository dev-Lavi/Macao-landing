import { Reveal } from "./reveal";

const features = [
  {
    icon: "/assets/icon-mic.svg",
    tint: "bg-orange-soft",
    title: "Infinite AI voice conversations",
    body: "Talk turn-by-turn with Macao across a 15-topic curriculum. The owl remembers what you said, so no two conversations repeat.",
    meta: "Powered by Gemini",
  },
  {
    icon: "/assets/icon-plane.svg",
    tint: "bg-gold-soft",
    title: "Real-world situation missions",
    body: "Airport arrival, hotel check-in, pharmacy counter. Five steps from listening to speaking, set in places you'll actually stand in.",
    meta: "Three travel missions",
  },
  {
    icon: "/assets/icon-sparkle.svg",
    tint: "bg-purple-soft",
    title: "Feedback that lands gently",
    body: "Each spoken attempt is scored 0–100, with a kind, specific correction and a chance to try again at your own pace.",
    meta: "Live speech scoring",
  },
  {
    icon: "/assets/icon-map.svg",
    tint: "bg-sky-soft",
    title: "A path that unlocks with you",
    body: "A winding learning map of completed, current and locked stages. New islands open when your accuracy says you're ready.",
    meta: "Server-verified progression",
  },
  {
    icon: "/assets/icon-chart.svg",
    tint: "bg-[#EAF6EF]",
    title: "Fluency, not just XP",
    body: "See accuracy, speaking, vocabulary and consistency together — plus your CEFR level from A1 to C2.",
    meta: "Four-axis fluency score",
  },
  {
    icon: "/assets/icon-trophy.svg",
    tint: "bg-[#FFF3D1]",
    title: "Streaks and friendly ranking",
    body: "Keep a habit with streak freezes and milestones, then see how today, this week or all time stacks up.",
    meta: "Global leaderboards",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-28"
      aria-labelledby="features-title"
    >
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
            What&apos;s inside
          </p>
          <h2
            id="features-title"
            className="mt-4 font-display text-display-md font-bold text-brown"
          >
            Built for the first sentence out loud.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-brown-80">
            Six pieces that work together: a patient tutor, real situations, honest
            feedback, and a map that shows you how far you&apos;ve come.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 60}>
              <article className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brown/20 hover:shadow-md">
                <span className={`icon-well ${feature.tint}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={feature.icon}
                    alt=""
                    width={26}
                    height={26}
                    className="h-[26px] w-[26px]"
                    aria-hidden="true"
                    loading="lazy"
                  />
                </span>
                <h3 className="mt-5 font-display text-[19px] font-semibold leading-snug text-brown">
                  {feature.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-brown-80">
                  {feature.body}
                </p>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                  {feature.meta}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
