import { Reveal } from "./reveal";

const languages = [
  { code: "en", native: "English", name: "English" },
  { code: "es", native: "Español", name: "Spanish" },
  { code: "ja", native: "日本語", name: "Japanese" },
  { code: "fr", native: "Français", name: "French" },
  { code: "de", native: "Deutsch", name: "German" },
  { code: "it", native: "Italiano", name: "Italian" },
  { code: "pt", native: "Português", name: "Portuguese" },
  { code: "hi", native: "हिन्दी", name: "Hindi" },
  { code: "ko", native: "한국어", name: "Korean" },
  { code: "zh", native: "简体中文", name: "Chinese" },
  { code: "ar", native: "العربية", name: "Arabic", rtl: true },
  { code: "ru", native: "Русский", name: "Russian" },
  { code: "tr", native: "Türkçe", name: "Turkish" },
  { code: "nl", native: "Nederlands", name: "Dutch" },
  { code: "vi", native: "Tiếng Việt", name: "Vietnamese" },
  { code: "id", native: "Bahasa Indonesia", name: "Indonesian" },
  { code: "pl", native: "Polski", name: "Polish" },
  { code: "sv", native: "Svenska", name: "Swedish" },
  { code: "el", native: "Ελληνικά", name: "Greek" },
  { code: "th", native: "ภาษาไทย", name: "Thai" },
];

export function Languages() {
  return (
    <section
      id="languages"
      className="scroll-mt-24 border-t border-line/70 bg-white/50 py-16 sm:py-20 lg:py-28"
      aria-labelledby="languages-title"
    >
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              Languages
            </p>
            <h2
              id="languages-title"
              className="mt-4 font-display text-display-md font-bold text-brown"
            >
              Twenty languages. One calm habit.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.7] text-brown-80">
              Pick the language you actually need, switch whenever you like. Every
              course is written for its own script — not translated from English.
            </p>
          </Reveal>

          <Reveal delay={80} className="flex-none">
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
              <span className="font-display text-[32px] font-bold leading-none text-brown">
                20
              </span>
              <span className="text-[12px] leading-snug text-brown-80">
                languages with native
                <br />
                script and romanization
              </span>
            </div>
          </Reveal>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {languages.map((language, index) => (
            <Reveal as="li" key={language.code} delay={Math.min(index, 12) * 25}>
              <div className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 transition-colors duration-200 hover:border-brown/20 hover:bg-cream/60">
                <span
                  className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-sand font-display text-[10px] font-bold uppercase tracking-wide text-brown-80"
                  aria-hidden="true"
                >
                  {language.code}
                </span>
                <span className="min-w-0">
                  <span
                    className="block truncate font-display text-[15px] font-semibold text-brown"
                    lang={language.code}
                    dir={language.rtl ? "rtl" : undefined}
                  >
                    {language.native}
                  </span>
                  <span className="block truncate text-[11px] font-medium text-brown-60">
                    {language.name}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </ul>

        <p className="mt-6 text-[13px] leading-relaxed text-brown-80">
          Arabic runs right-to-left, so the interface flips automatically. Romanization
          appears beside every phrase, and native-voice audio is available in all 20
          languages.
        </p>
      </div>
    </section>
  );
}
