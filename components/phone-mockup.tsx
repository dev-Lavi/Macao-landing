import { Mic, Speaker } from "./icons";

const waveHeights = [35, 60, 85, 45, 70, 100, 55, 78, 40, 65, 92, 50];

export function PhoneMockup() {
  return (
    <div
      className="relative mx-auto w-full max-w-[330px] rounded-[46px] bg-[#3a241a] p-[9px] shadow-xl"
      role="img"
      aria-label="Preview of the MacaoAI AI Talk screen: a Japanese conversation with the owl tutor, a 92 pronunciation score and a gentle correction tip."
    >
      <div className="overflow-hidden rounded-[38px] bg-[var(--bg)]">
        {/* status bar */}
        <div
          className="flex items-center justify-between bg-[var(--bg)] px-6 pb-1 pt-3 text-[10px] font-semibold text-brown"
          aria-hidden="true"
        >
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-brown/90" />
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-brown/70" />
            <span className="h-2 w-3 rounded-sm bg-brown/70" />
            <span className="h-2 w-4 rounded-sm bg-brown/70" />
          </span>
        </div>

        {/* app header */}
        <div className="flex items-center justify-between border-b border-line/80 bg-[var(--bg)] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F1E1BE] ring-2 ring-white">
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
            <div>
              <p className="font-display text-[14px] font-semibold leading-tight text-brown">
                Macao
              </p>
              <p className="flex items-center gap-1 text-[10px] font-medium text-brown-80">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                AI tutor · listening
              </p>
            </div>
          </div>
          <span className="rounded-full border border-line bg-white px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-brown-80">
            0.75×
          </span>
        </div>

        {/* conversation */}
        <div className="space-y-3 px-3.5 py-4">
          <div className="flex items-start gap-2">
            <div className="max-w-[86%] rounded-[18px] rounded-tl-none border border-line bg-white p-3 shadow-xs">
              <p className="text-[13px] font-medium leading-snug text-brown" lang="ja">
                こんにちは！今日はどこへ行きますか？
              </p>
              <p className="mt-1 text-[10px] leading-snug text-brown-80">
                Konnichiwa! Kyō wa doko e ikimasu ka?
              </p>
              <p className="mt-1 text-[10px] leading-snug text-brown-60">
                Hi! Where are you going today?
              </p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-brown/5 px-2 py-1 text-[9px] font-semibold text-brown-80">
                <Speaker className="h-3 w-3" />
                Tap to hear
              </span>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="max-w-[82%] rounded-[18px] rounded-tr-none bg-brown p-3 shadow-sm">
              <p className="text-[13px] font-medium leading-snug text-white" lang="ja">
                東京へ行きます。
              </p>
              <p className="mt-1 text-[10px] leading-snug text-white/70">
                Tōkyō e ikimasu. · I&apos;m going to Tokyo.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 pl-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF6EF] px-2.5 py-1 text-[10px] font-semibold text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              92 pronunciation
            </span>
            <span className="text-[10px] font-medium text-brown-60">+15 XP</span>
          </div>

          <div className="rounded-2xl border border-gold/40 bg-gold-soft/70 p-3">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#A97C00]">
              Gentle correction
            </p>
            <p className="mt-1 text-[11px] leading-snug text-brown-80">
              Lovely! Add <span className="font-semibold text-brown">へ</span> after 東京 to
              show direction. Try once more?
            </p>
          </div>
        </div>

        {/* recording bar */}
        <div className="border-t border-line bg-white px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 flex-1 items-end justify-center gap-[3px]" aria-hidden="true">
              {waveHeights.map((height, index) => (
                <span
                  key={index}
                  className="wave-bar w-[3px] rounded-full bg-orange/70"
                  style={{
                    height: `${height}%`,
                    animationDelay: `${index * 90}ms`,
                  }}
                />
              ))}
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange text-white shadow-cta">
              <Mic className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-1.5 text-center text-[9px] font-medium uppercase tracking-[0.14em] text-brown-60">
            Hold to speak
          </p>
        </div>
      </div>
    </div>
  );
}
