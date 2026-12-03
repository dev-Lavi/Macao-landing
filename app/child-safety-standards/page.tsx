import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Child Safety Standards",
  description:
    "MacaoAI child safety standards: the 13+ age limit, zero tolerance for child sexual abuse material, how to report a concern, our response times and our point of contact.",
  alternates: { canonical: "/child-safety-standards" },
};

export default function ChildSafetyPage() {
  return (
    <LegalShell
      current="child-safety-standards"
      eyebrow="Legal · Safety"
      title="Child Safety Standards"
      description={`${site.appName} is a language-learning app for learners aged ${site.minAge} and over. We publish these standards so that parents, reviewers and authorities know exactly what we allow, what we prohibit and how quickly we act.`}
    >
      <h2>1. Who the app is for</h2>
      <p>
        {site.appName} is not directed to children under {site.minAge}. It is rated and marketed for
        general audiences aged {site.minAge}+, and it does not include a children’s mode, a
        kids-only profile or parental controls. We do not knowingly collect personal information
        from anyone under {site.minAge}. If we learn that a child under {site.minAge} has created an
        account, we delete the account and its data.
      </p>

      <h2>2. Zero tolerance for child sexual abuse material</h2>
      <p>
        There is no place on {site.appName} for child sexual abuse material (CSAM) or for content
        that sexualises, grooms or endangers a minor. This applies to usernames, avatars, anything a
        learner asks the AI tutor to generate, and anything sent to our support inbox.
      </p>
      <p>
        When we become aware of such content or behaviour we: remove it immediately; delete the
        associated account; preserve the minimum records needed for an investigation; and report it
        to the appropriate authority — in {site.country} the relevant cybercrime and child-protection
        authorities, and internationally to bodies such as NCMEC where applicable. We cooperate with
        lawful requests from law enforcement.
      </p>

      <h2>3. How to report a concern</h2>
      <p>
        Email <a href={`mailto:${site.supportEmail}?subject=Child%20safety`}>{site.supportEmail}</a>{" "}
        with the subject line <strong>“Child safety”</strong>. Include, as far as you can:
      </p>
      <ul>
        <li>the username or display name involved;</li>
        <li>what happened, and where in the app you saw it;</li>
        <li>the language you were practising and the approximate date and time;</li>
        <li>a screenshot if it is safe to share one — do not forward the material itself.</li>
      </ul>
      <p>
        Do not redistribute suspected illegal material. If a child is in immediate danger, contact
        your local emergency services first.
      </p>

      <h2>4. Our response times</h2>
      <ul>
        <li>
          <strong>Child safety reports</strong> — reviewed the same day where possible, and always
          within 24 hours.
        </li>
        <li>
          <strong>Content or account removal</strong> — immediately upon confirmation.
        </li>
        <li>
          <strong>Authority requests</strong> — handled as quickly as the request requires, with data
          limited to what is legally demanded.
        </li>
      </ul>

      <h2>5. Safety by design</h2>
      <ul>
        <li>No direct messages between learners and no public posting, comments or profiles.</li>
        <li>
          Leaderboards expose only a username, avatar, XP, rank and country flag — never an email
          address, age or location.
        </li>
        <li>
          The app requests only the microphone and internet permissions; it has no access to
          contacts, location, photos beyond one avatar you deliberately pick, or files.
        </li>
        <li>
          The AI tutor runs on a server-side API with a language-teaching prompt and a content
          filter, and learners can be removed for attempting to misuse it.
        </li>
        <li>Account deletion is self-service, immediate and permanent.</li>
      </ul>

      <h2>6. Parents and guardians</h2>
      <p>
        If your child under {site.minAge} has an account, email us from the address on that account
        (or explain the situation if you cannot access it) and we will delete the account and its
        data within 7 days of verification. You can read exactly what is removed on the{" "}
        <a href="/delete-account">account deletion page</a>.
      </p>

      <h2>7. Point of contact</h2>
      <p>
        Child safety is handled by <strong>{site.developer}</strong>, the developer of{" "}
        {site.appName}, based in {site.country}.
        <br />
        Email: <a href={`mailto:${site.supportEmail}?subject=Child%20safety`}>{site.supportEmail}</a>{" "}
        (subject: “Child safety”)
      </p>

      <h2>8. Related policies</h2>
      <p>
        Read the <a href="/community-guidelines">Community Guidelines</a>,{" "}
        <a href="/terms-and-conditions">Terms &amp; Conditions</a> and{" "}
        <a href="/privacy-policy">Privacy Policy</a> — including section 14 on children’s privacy.
      </p>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
