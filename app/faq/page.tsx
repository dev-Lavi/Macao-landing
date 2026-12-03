import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common MacaoAI questions: price, languages, accounts, how voice practice works, data and privacy, offline use and account deletion.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "Is MacaoAI free?",
    answer:
      "Yes. The app is free to download and use, there are no in-app purchases and no subscription. If paid features are introduced later, the price and terms will be published before they go on sale.",
  },
  {
    question: "Which languages can I learn?",
    answer:
      "Twenty: English, Spanish, Japanese, French, German, Italian, Portuguese, Hindi, Korean, Chinese (Mandarin), Arabic, Russian, Turkish, Dutch, Vietnamese, Indonesian, Polish, Swedish, Greek and Thai. Arabic is displayed right to left, and every language includes romanisation alongside its native script.",
  },
  {
    question: "Do I need an account?",
    answer:
      "Yes. An account keeps your progress, streaks and checkpoints in sync and puts you on the leaderboard. You can sign up with an email address and password, or with Google in one tap.",
  },
  {
    question: "How does voice practice actually work?",
    answer:
      "You hold the microphone control and speak. Android’s speech recognition converts your speech to text — on the device where an offline language pack is installed, otherwise through Google’s speech service. Macao then scores your pronunciation, offers a correction and replies in the target language, and the reply is read aloud by your device’s text-to-speech voice. We do not store audio recordings.",
  },
  {
    question: "Are my conversations private?",
    answer:
      "Your conversations are tied to your account and are not published or shown to other learners. The text of your turns is sent to Google’s Gemini API so the tutor can reply, and we do not use it for advertising. Please do not share sensitive personal information with the tutor. Full detail is in the Privacy Policy.",
  },
  {
    question: "Can I use the app offline?",
    answer:
      "Partly. Downloaded lessons and missions stay readable, and speech recognition works offline when your device has the right language pack. Generating new AI replies needs a connection, so AI Talk pauses without one and resumes when you are back online.",
  },
  {
    question: "How do I delete my account?",
    answer:
      "Open the app, sign in, go to Profile → Settings, scroll to the action links and tap DELETE MY ACCOUNT, then confirm. It is immediate and permanent. If you cannot sign in, use the deletion page to send an email request instead — we complete those within 7 days of verification.",
  },
  {
    question: "I forgot my password. What now?",
    answer:
      "On the sign-in screen choose the password reset option and we will email a reset link to the address on your account. If you signed up with Google, sign in with Google instead — there is no separate password to reset.",
  },
  {
    question: "Will the app run on my phone?",
    answer:
      "MacaoAI supports Android 7.0 (API 24) and newer, with Google Play Services and a microphone. Older devices and devices without Play Services are not supported.",
  },
  {
    question: "How accurate are the corrections?",
    answer:
      "The tutor is good at catching grammar, particles, word order and pronunciation slips, and it explains them in plain language. It is not infallible: AI replies can be wrong or slightly unnatural, so treat them as practice rather than as an authority. Tell us about a bad correction and it gets looked at.",
  },
  {
    question: "Do streaks and leaderboards cost anything?",
    answer:
      "No. Streaks, streak freezes, achievements and the daily, weekly and all-time leaderboards are part of the free app. Leaderboards show your username, avatar, XP and country flag — never your email address.",
  },
  {
    question: "Something is broken. How do I report it?",
    answer:
      "Email us from the contact page with your phone model, Android version, the language you were practising and what went wrong. Screenshots help. Security issues are acknowledged within 48 hours; everything else within two business days.",
  },
];

export default function FaqPage() {
  return (
    <LegalShell
      current="faq"
      eyebrow="Support"
      title="Frequently asked questions"
      description="The short answers, in the order people usually ask them. If yours is not here, the contact page reaches a human."
      showLastUpdated={false}
    >
      <div className="not-prose space-y-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="faq-item">
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>

      <h2>Still stuck?</h2>
      <p>
        Write to <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or use the{" "}
        <a href="/contact">contact form</a>. For account and data removal, the{" "}
        <a href="/delete-account">deletion page</a> has the exact steps. For anything unsafe or
        involving a child, see our <a href="/child-safety-standards">child safety standards</a>.
      </p>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
