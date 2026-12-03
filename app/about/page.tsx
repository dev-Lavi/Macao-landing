import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "MacaoAI is a voice-first AI language tutor for Android in 20 languages, built by an independent developer in India.",
  alternates: { canonical: "/about" },
};

const facts = [
  { label: "App", value: `${site.appName} for Android` },
  { label: "What it does", value: "Voice-first language practice with an AI tutor" },
  { label: "Languages", value: "20, including Arabic with right-to-left support" },
  { label: "Levels", value: "CEFR A1 to C2, tracked as you practise" },
  { label: "Price", value: "Free to start" },
  { label: "Built by", value: `${site.developer}, ${site.country}` },
  { label: "Contact", value: site.supportEmail },
];

export default function AboutPage() {
  return (
    <LegalShell
      current="about"
      eyebrow="About"
      title="A tutor that waits for you to speak"
      description="MacaoAI exists because most language apps teach you to recognise a language while real life asks you to produce one — at a check-in desk, a pharmacy counter, or the moment a conversation turns."
      showLastUpdated={false}
    >
      <h2>What the app is</h2>
      <p>
        {site.appName} is a language-learning app for Android built around speaking. You hold the
        microphone, say something in the language you are learning, and Macao — the owl who runs the
        place — replies, scores your pronunciation and corrects you gently. There are no
        tap-the-right-tile drills in the main loop.
      </p>
      <p>
        Around that core: twenty languages with native script and romanisation, fifteen conversation
        topics, five-step situation missions set in places like an airport arrival hall or a hotel
        front desk, CEFR level tracking, a four-axis fluency score, streaks and global leaderboards.
      </p>

      <h2>Why it is built this way</h2>
      <ul>
        <li>
          <strong>Speaking first.</strong> Recognition is not production. Every session asks you to
          make sound, not to pick an option.
        </li>
        <li>
          <strong>Corrections without shame.</strong> Mistakes get a short explanation and a retry,
          never a red cross and a lost heart.
        </li>
        <li>
          <strong>Context over word lists.</strong> Missions rehearse the exact situations that make
          travel stressful.
        </li>
        <li>
          <strong>Privacy by default.</strong> No advertising, no tracking SDKs, no data sales. The
          app asks for the microphone and the internet, and nothing else.
        </li>
        <li>
          <strong>Progress that survives.</strong> Checkpoints are stored on the device and in the
          cloud, so closing the app mid-sentence does not cost you the lesson.
        </li>
      </ul>

      <h2>Who builds it</h2>
      <p>
        {site.appName} is designed, developed and supported by <strong>{site.developer}</strong>, an
        independent developer based in {site.country}. It is a small product made with care rather
        than a large company’s side project: the Android app, the API, the curriculum and the owl
        illustrations are all part of the same effort.
      </p>
      <p>
        Because one person reads the inbox, feedback reaches the roadmap quickly. If something feels
        wrong — a correction that is too harsh, a translation that misses the register, a language
        that needs better audio — write to{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
      </p>

      <h2>At a glance</h2>
      <table>
        <tbody>
          {facts.map((fact) => (
            <tr key={fact.label}>
              <th scope="row">{fact.label}</th>
              <td>{fact.value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Where to go next</h2>
      <p>
        Read the <a href="/faq">FAQ</a> for practical answers, the{" "}
        <a href="/privacy-policy">Privacy Policy</a> for what happens to your data, or{" "}
        <a href="/contact">get in touch</a>. The app itself is available from the{" "}
        <a href="/#download">download section</a> of the home page.
      </p>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
