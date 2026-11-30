import { Reveal } from "./reveal";

const axes = [
  { label: "Accuracy", value: 82, bar: "from-[#FF7B42] to-[#FFA949]" },
  { label: "Speaking", value: 76, bar: "from-[#38B6FF] to-[#4E9FDF]" },
  { label: "Vocabulary", value: 88, bar: "from-[#48BB78] to-[#38A169]" },
  { label: "Consistency", value: 71, bar: "from-[#F56565] to-[#E53E3E]" },
];

const heat = [
  0, 1, 2, 0, 3, 1, 0, 2, 3, 1, 2, 3, 0, 1, 1, 2, 0, 3, 2, 1, 3, 2, 1, 0, 2, 3, 3, 1,
  2, 0, 1, 2, 3, 2, 1,
];

const cefr = ["A1", "A2", "B1", "B2", "C1", "C2"];

export function AnalyticsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28" aria-labelledby="analytics-title">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              Progress you can see
            </p>
            <h2
              id="analytics-title"
              className="mt-4 font-display text-display-md font-bold text-brown"
            >
              Fluency you can actually measure.
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-[1.7] text-brown-80">
              XP is a nice pat on the back. MacaoAI also tracks what matters:
              pronunciation accuracy, vocabulary retention, error rate and the habit
              itself — rolled into one CEFR level.
            </p>

            <div className="mt-8 rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                    Your Spanish
                  </p>
                  <p className="mt-1 font-display text-[22px] font-bold text-brown">
                    Working towards B1
                  </p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple to-purple-deep font-display text-lg font-bold text-white shadow-md">
                  A2
                </span>
              </div>

              <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                {cefr.map((level, index) => (
                  <div key={level} className="flex-1">
                    <div
                      className={`h-1.5 rounded-full ${
                        index < 2
                          ? "bg-gradient-to-r from-purple to-purple-deep"
                          : "bg-sand"
                      }`}
                    />
                    <p
                      className={`mt-1.5 text-center text-[9px] font-semibold ${
                        index < 2 ? "text-brown-80" : "text-brown-60"
                      }`}
                    >
                      {level}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {axes.map((axis) => (
                  <div key={axis.label}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[12px] font-medium text-brown-80">
                        {axis.label}
                      </span>
                      <span className="font-display text-[12px] font-bold text-brown">
                        {axis.value}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-sand">
                      <span
                        className={`block h-full rounded-full bg-gradient-to-r ${axis.bar}`}
                        style={{ width: `${axis.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[10px] font-medium text-brown-60">
                Product preview — sample learner data.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90} className="relative">
            <div className="relative overflow-hidden rounded-4xl border border-line bg-[#FBF3EA] shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/analytics-owl.png"
                alt="Macao the owl reviewing a rising progress chart"
                width={1024}
                height={1024}
                className="h-auto w-full"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="absolute -bottom-6 right-2 w-[268px] rounded-2xl border border-line bg-white p-4 shadow-lg sm:right-5">
              <div className="flex items-center justify-between">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                  Last 5 weeks
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#A97C00]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/icon-fire.svg"
                    alt=""
                    width={12}
                    height={12}
                    className="h-3 w-3"
                    aria-hidden="true"
                  />
                  12 days
                </span>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1" aria-hidden="true">
                {heat.map((level, index) => (
                  <span
                    key={index}
                    className={`aspect-square rounded-[3px] ${
                      level === 0
                        ? "bg-sand"
                        : level === 1
                          ? "bg-[#D9B98E]"
                          : level === 2
                            ? "bg-[#B37F60]"
                            : "bg-[#E8572A]"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-[9px] font-medium text-brown-60">
                <span>Less</span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-[2px] bg-sand" />
                  <span className="h-2 w-2 rounded-[2px] bg-[#D9B98E]" />
                  <span className="h-2 w-2 rounded-[2px] bg-[#B37F60]" />
                  <span className="h-2 w-2 rounded-[2px] bg-orange" />
                </span>
                <span>More</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
