import { Reveal } from "./reveal";

const problems = [
  {
    index: "01",
    title: "Tapping isn't talking",
    body: "Matching pairs and guessing multiple choice trains your finger, not your mouth. The first real conversation still feels like a cold plunge.",
  },
  {
    index: "02",
    title: "Scripted dialogues run out",
    body: "Order the same pretend coffee twice and you've seen the whole app. Real fluency needs a partner who never runs out of things to say.",
  },
  {
    index: "03",
    title: "Correction shouldn't sting",
    body: "Red crosses and lost hearts make you cautious. Confidence grows when feedback is specific, kind, and followed by another try.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28" aria-labelledby="problem-title">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              The gap
            </p>
            <h2
              id="problem-title"
              className="mt-4 font-display text-display-md font-bold text-brown"
            >
              You don&apos;t need more flashcards. You need to talk.
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-[1.7] text-brown-80">
              Most apps are built to keep you tapping. MacaoAI is built to get you
              speaking — out loud, on the spot, with someone who is genuinely glad you
              tried.
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-white/70 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/icon-sparkle.svg"
                alt=""
                width={26}
                height={26}
                className="mt-0.5 h-6 w-6"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-brown-80">
                Every session is a conversation. Every correction comes with a reason
                and a retry.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {problems.map((problem, i) => (
              <Reveal key={problem.index} delay={80 + i * 80}>
                <article className="group relative flex gap-5 rounded-3xl border border-line bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-brown/20 hover:shadow-md sm:p-6">
                  <span className="font-display text-[13px] font-bold tracking-[0.12em] text-orange">
                    {problem.index}
                  </span>
                  <div>
                    <h3 className="font-display text-[19px] font-semibold text-brown">
                      {problem.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-brown-80">
                      {problem.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
