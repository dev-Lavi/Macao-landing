import { Speaker } from "./icons";
import { Reveal } from "./reveal";

const missions = [
  { icon: "/assets/icon-plane.svg", name: "Airport Arrival", place: "Tokyo · Haneda" },
  { icon: "/assets/icon-key.svg", name: "Hotel Check-In", place: "Ryokan Sakura" },
  { icon: "/assets/icon-pharmacy.svg", name: "Pharmacy Counter", place: "Matsumoto Kiyoshi" },
];

const steps = [
  "Listen to the scene and pick out the key detail.",
  "Learn the signage you'll actually see — station, departures, baggage claim.",
  "Match the documents or items the host asks for.",
  "Say the phrase that gets you through, out loud.",
  "Collect XP, stars and a cultural tip for the country.",
];

export function Missions() {
  return (
    <section
      id="missions"
      className="relative scroll-mt-24 overflow-hidden bg-cream py-16 sm:py-20 lg:py-28"
      aria-labelledby="missions-title"
    >
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-4xl border border-line bg-[#FBF3EA] shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/mission-owl.png"
                alt="Macao the owl with a suitcase and boarding pass, ready for a trip"
                width={1024}
                height={1024}
                className="h-auto w-full"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="absolute -bottom-6 left-4 w-[248px] rounded-2xl border border-line bg-white p-4 shadow-lg sm:left-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                  Your line
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-soft text-sky">
                  <Speaker className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-1.5 font-display text-[17px] font-semibold text-brown" lang="ja">
                コーヒーをお願いします
              </p>
              <p className="mt-1 text-[11px] leading-snug text-brown-80">
                Kōhī o onegaishimasu · One coffee, please.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              Situation missions
            </p>
            <h2
              id="missions-title"
              className="mt-4 font-display text-display-md font-bold text-brown"
            >
              Order coffee in Tokyo. Check in at a ryokan. Ask for what you need.
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-[1.7] text-brown-80">
              Five-step simulations built around the moments that make travel feel
              hard — with local names, real phrases and the cultural context a
              phrasebook leaves out.
            </p>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-3">
              {missions.map((mission) => (
                <div
                  key={mission.name}
                  className="rounded-2xl border border-line bg-white/80 p-3.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mission.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6"
                    aria-hidden="true"
                    loading="lazy"
                  />
                  <p className="mt-2.5 font-display text-[13px] font-semibold leading-tight text-brown">
                    {mission.name}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-brown-60">
                    {mission.place}
                  </p>
                </div>
              ))}
            </div>

            <ol className="mt-7 space-y-2.5">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-[3px] flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brown/[0.08] font-display text-[10px] font-bold text-brown">
                    {index + 1}
                  </span>
                  <span className="text-[14px] leading-relaxed text-brown-80">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
