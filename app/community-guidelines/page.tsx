import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community Guidelines",
  description:
    "How learners behave on MacaoAI leaderboards and in AI conversations: what is allowed, what is not, how we enforce it, and how to report a problem.",
  alternates: { canonical: "/community-guidelines" },
};

export default function CommunityGuidelinesPage() {
  return (
    <LegalShell
      current="community-guidelines"
      eyebrow="Legal · Community"
      title="Community Guidelines"
      description={`${site.appName} has no public feed, no direct messages and no way to post content to other learners — but your username, avatar, country flag and rank are visible on leaderboards, and your conversations go to an AI service. These rules cover both.`}
    >
      <h2>1. Where these rules apply</h2>
      <ul>
        <li>
          <strong>Leaderboards</strong> — the display name or username, avatar and country flag that
          other learners can see next to your XP and rank.
        </li>
        <li>
          <strong>Conversations with Macao</strong> — what you ask the tutor to say or generate.
        </li>
        <li>
          <strong>Messages to us</strong> — reports, feedback and support email.
        </li>
      </ul>
      <p>
        There is no in-app chat between learners and no place to upload public content, so most
        community risks are limited to names, avatars and how the tutor is used.
      </p>

      <h2>2. Be respectful</h2>
      <ul>
        <li>
          Choose a username and avatar that are yours to use and that a stranger would not find
          abusive, hateful, sexually explicit or deliberately shocking.
        </li>
        <li>Do not impersonate another person, a company, or {site.appName} staff.</li>
        <li>
          Do not use names, avatars or messages to harass, threaten, demean or expose anyone —
          including on the basis of race, ethnicity, nationality, religion, disability, gender or
          sexual orientation.
        </li>
        <li>Do not publish anyone else’s personal information, including their address or contact details.</li>
      </ul>

      <h2>3. Use the tutor honestly</h2>
      <ul>
        <li>Practise languages — that is what it is for.</li>
        <li>
          Do not try to make the tutor produce sexual content involving minors, instructions for
          harm, hate speech, or other content that would be illegal to create or share. This is a
          zero-tolerance line and accounts that cross it are removed.
        </li>
        <li>
          Do not attempt to break, jailbreak or extract the underlying prompts or models, and do not
          automate requests to the service.
        </li>
        <li>
          Do not present AI-generated text as human-authored professional advice, translation or
          certification.
        </li>
      </ul>

      <h2>4. Keep the service fair</h2>
      <ul>
        <li>One account per person. Do not create accounts to inflate leaderboard positions.</li>
        <li>Do not use scripts, emulators or modified clients to farm XP.</li>
        <li>Do not attempt to access another learner’s account or data.</li>
        <li>Do not probe, scan or attack the app, our API or this website.</li>
      </ul>

      <h2>5. How we enforce these rules</h2>
      <p>
        Reports are read by a human. Depending on severity and history, we may:
      </p>
      <ol>
        <li>ask you to change a username or avatar;</li>
        <li>reset a display name or remove an image ourselves;</li>
        <li>remove leaderboard entries or XP gained through abuse;</li>
        <li>suspend the account temporarily; or</li>
        <li>
          delete the account permanently, with no refund owed (the app is free), where the breach is
          serious — for example content sexualising minors, credible threats, or coordinated
          manipulation of the service.
        </li>
      </ol>
      <p>
        Where the law requires it, we report serious cases to the relevant authorities and preserve
        the minimum information needed for an investigation.
      </p>

      <h2>6. Reporting a problem</h2>
      <p>
        Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> with the subject
        “Report” and include the username involved, the language and screen, and what happened. If a
        child is at risk, put “Child safety” in the subject so it jumps the queue — see our{" "}
        <a href="/child-safety-standards">child safety standards</a>.
      </p>
      <p>We aim to acknowledge reports within two business days and act on urgent safety reports the same day.</p>

      <h2>7. Appeals</h2>
      <p>
        If you believe an action against your account was a mistake, reply to the notice or email us
        within 30 days with your side of the story. A different review of the facts is made where
        possible, and you will get a clear answer either way.
      </p>

      <h2>8. Relationship to the Terms</h2>
      <p>
        These guidelines sit inside the <a href="/terms-and-conditions">Terms &amp; Conditions</a>,
        which govern your use of the app. Breaching them is a breach of those terms.
      </p>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
