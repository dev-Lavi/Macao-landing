const languages = [
  { native: "English", name: "English" },
  { native: "Español", name: "Spanish" },
  { native: "日本語", name: "Japanese" },
  { native: "Français", name: "French" },
  { native: "Deutsch", name: "German" },
  { native: "Italiano", name: "Italian" },
  { native: "Português", name: "Portuguese" },
  { native: "हिन्दी", name: "Hindi" },
  { native: "한국어", name: "Korean" },
  { native: "简体中文", name: "Chinese" },
  { native: "العربية", name: "Arabic" },
  { native: "Русский", name: "Russian" },
  { native: "Türkçe", name: "Turkish" },
  { native: "Nederlands", name: "Dutch" },
  { native: "Tiếng Việt", name: "Vietnamese" },
  { native: "Bahasa Indonesia", name: "Indonesian" },
  { native: "Polski", name: "Polish" },
  { native: "Svenska", name: "Swedish" },
  { native: "Ελληνικά", name: "Greek" },
  { native: "ภาษาไทย", name: "Thai" },
];

function LanguageRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
      {...(hidden ? {} : { "aria-label": "Languages available in MacaoAI" })}
    >
      {languages.map((language) => (
        <li key={language.name} className="flex items-center gap-2.5 px-5 py-1">
          <span className="font-display text-[15px] font-semibold text-brown sm:text-[17px]">
            {language.native}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-brown-60">
            {language.name}
          </span>
          <span className="ml-3 h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function LanguageMarquee() {
  return (
    <section
      aria-labelledby="languages-strip-title"
      className="border-y border-line/70 bg-white/55 py-4"
    >
      <h2
        id="languages-strip-title"
        className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-brown-60"
      >
        20 languages. One calm habit.
      </h2>
      <div className="mask-fade-x mt-2 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="marquee-track flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          <LanguageRow />
          <LanguageRow hidden />
        </div>
      </div>
    </section>
  );
}
