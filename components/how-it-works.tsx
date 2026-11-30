import { Reveal } from "./reveal";

const steps = [
  {
    title: "Pick a language and a level",
    body: "Choose from 20 languages, tell Macao what you already know and why you're learning. The curriculum, missions and voice all adjust to you.",
    detail: "Beginner to advanced",
  },
  {
    title: "Talk to Macao",
    body: "Hold the mic and say something — anything. You'll get a score, a gentle correction and a natural reply, then another turn.",
    detail: "Six minutes a day is enough",
  },
  {
    title: "Take it into the real world",
    body: "Rehearse the airport, the hotel desk or the pharmacy in a mission, then walk in already knowing what to say.",
    detail: "With a cultural tip at the end",
  },
];

const notes = ["No placement test", "Pause whenever", "Slow mode built in"];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-28"
      aria-labelledby="how-title"
    >
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
            How it works
          </p>
          <h2
            id="how-title"
            className="mt-4 font-display text-display-md font-bold text-brown"
          >
            Three steps to your first conversation.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-brown-80">
            No lesson plan to build, no tutor to book. Open the app, speak, and let
            the owl take it from there.
          </p>
        </Reveal>

        <div className="relative mt-12 lg:mt-16">
          <div
            className="absolute left-[12%] right-[12%] top-[34px] hidden border-t-2 border-dashed border-brown/15 lg:block"
            aria-hidden="true"
          />
          <ol className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 90}>
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 flex h-[68px] w-[68px] flex-none items-center justify-center rounded-full border-2 border-brown/10 bg-white font-display text-[26px] font-bold text-brown shadow-sm">
                      {index + 1}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brown-60">
                      {step.detail}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[21px] font-semibold text-brown">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-brown-80">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-2 lg:mt-16">
          {notes.map((note) => (
            <span
              key={note}
              className="rounded-full border border-line bg-white/70 px-4 py-2 text-[12px] font-semibold text-brown-80"
            >
              {note}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
