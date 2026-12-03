import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { SupportForm } from "@/components/support-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Reach MacaoAI support by email or through the contact form. Response times, what to include in your message, and how to request account deletion.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    title: "General support",
    detail: "Questions about the app, lessons, languages or your account.",
    response: "Within 2 business days",
  },
  {
    title: "Account deletion",
    detail: "Requests to delete your account or specific data.",
    response: "Within 7 days of verification",
  },
  {
    title: "Privacy requests",
    detail: "Access, correction, export or an objection to processing.",
    response: "Within 30 days",
  },
  {
    title: "Security reports",
    detail: "Suspected vulnerabilities in the app, API or this website.",
    response: "Acknowledged within 48 hours",
  },
];

export default function ContactPage() {
  return (
    <LegalShell
      current="contact"
      eyebrow="Support"
      title="Contact us"
      description={`${site.appName} is built and supported by one developer, so messages are read by a person rather than a ticket robot. Email is the fastest route — the form below opens a pre-filled draft in your own mail app.`}
      showLastUpdated={false}
    >
      <div className="not-prose grid gap-4 sm:grid-cols-2">
        {channels.map((channel) => (
          <div key={channel.title} className="card p-5">
            <h3 className="font-display text-[15px] font-semibold text-brown">{channel.title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-brown-80">{channel.detail}</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#EAF6EF] px-3 py-1 text-[11.5px] font-semibold text-[#256B45]">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              {channel.response}
            </p>
          </div>
        ))}
      </div>

      <p className="legal-updated">
        Support email:{" "}
        <a href={`mailto:${site.supportEmail}`} className="font-semibold">
          {site.supportEmail}
        </a>
        . We do not offer phone support, and we never ask for your password.
      </p>

      <h2>Send a message</h2>
      <SupportForm
        subjectPrefix="MacaoAI support"
        topics={[
          "Bug report",
          "Problem with lessons or audio",
          "Account or sign-in issue",
          "Language or content feedback",
          "Privacy or data request",
          "Something else",
        ]}
        submitLabel="Open email draft"
        note="Nothing is stored on this site — the button opens your mail app with the details already filled in."
      />

      <h2>What to include</h2>
      <p>Help us fix things in one round trip:</p>
      <ul>
        <li>the email address on your account (not your password);</li>
        <li>your phone model and Android version (Settings → About phone);</li>
        <li>the language you were practising and the screen you were on;</li>
        <li>what you expected to happen, and what happened instead;</li>
        <li>a screenshot, if it is safe to share one.</li>
      </ul>

      <h2>Before you write</h2>
      <p>
        Many questions are answered already in the <a href="/faq">FAQ</a>. Account and data
        deletion has its own walkthrough on the <a href="/delete-account">deletion page</a>. If your
        question is about a child’s account or something unsafe, say so in the subject line and we
        will prioritise it — see our <a href="/child-safety-standards">child safety standards</a>.
      </p>

      <h2>Postal contact</h2>
      <p>
        {site.developer}
        <br />
        {site.country}
        <br />
        Email: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
      </p>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
