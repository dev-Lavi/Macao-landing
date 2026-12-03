import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What MacaoAI collects, why we collect it, who processes it, how long we keep it, and how to access, correct or delete your data.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      current="privacy-policy"
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      description={`How ${site.appName} handles your account details, your learning progress and the conversations you have with Macao. Short version: we collect what the app needs to teach you, we do not sell it, and you can delete it.`}
    >
      <h2>1. Who we are</h2>
      <p>
        {site.appName} is a voice-first language-learning app for Android, operated by{" "}
        <strong>{site.developer}</strong>, an independent developer based in {site.country}{" "}
        (“we”, “us”). This policy covers the {site.appName} Android app and the website at{" "}
        <a href={site.website}>{site.website.replace("https://", "")}</a>. It does not cover
        third-party sites we link to.
      </p>
      <p>
        For any privacy question, or to exercise a right described in section 13, email{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
      </p>

      <h2>2. Information you give us</h2>
      <ul>
        <li>
          <strong>Account details</strong> — your display name, username and email address. If you
          sign in with Google, we receive your name, email address and profile picture URL from
          Google. Your password is handled by Firebase Authentication, which stores only a salted
          hash; we never see or store the password itself.
        </li>
        <li>
          <strong>Profile photo</strong> — optional. If you upload one, it is stored with our image
          host (Cloudinary) and shown on your profile and on leaderboards.
        </li>
        <li>
          <strong>Learning preferences</strong> — the native language, target language, current
          level, reason for learning and age group you pick during setup, plus any settings you
          change later.
        </li>
        <li>
          <strong>Messages you send us</strong> — anything you write to{" "}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or submit through the{" "}
          <a href="/contact">contact form</a>.
        </li>
      </ul>

      <h2>3. Information created while you learn</h2>
      <ul>
        <li>Lessons and situation missions you start, complete or abandon, and your position in each.</li>
        <li>
          Conversation content: the turns you type or speak to Macao, the replies Macao generates,
          and the pronunciation scores and corrections attached to them.
        </li>
        <li>
          Progress and gamification data: XP, streaks, streak freezes, active days, achievements,
          stars, unlocked levels and checkpoints.
        </li>
        <li>
          Fluency and analytics data: CEFR level estimate, accuracy, pronunciation, vocabulary
          retention, error rate and topic history.
        </li>
        <li>
          Leaderboard data: your username, avatar, XP totals, rank and country flag. Your email
          address is never shown to other learners.
        </li>
      </ul>

      <h2>4. Voice and microphone data</h2>
      <p>
        The microphone is used only while you hold the record control in a lesson, mission or AI
        Talk session. Your speech is converted to text by Android’s speech recognition, which runs
        on your device where an offline language pack is available and otherwise through Google’s
        speech recognition service. <strong>We do not store audio recordings.</strong> Only the
        resulting text, together with your language and level, is sent to our servers and to the AI
        service described in section 8. Spoken replies are generated on your device by Android’s
        text-to-speech engine.
      </p>

      <h2>5. Technical information</h2>
      <p>
        Our API and hosting providers keep standard server logs: IP address, request path, timestamp,
        response status and error diagnostics. We use these for security, rate limiting and
        debugging. When you contact support we also receive whatever you choose to include, such as
        your app version and Android version.
      </p>

      <h2>6. What we do not collect</h2>
      <ul>
        <li>Precise or approximate location — the app does not request a location permission.</li>
        <li>Contacts, calendar, SMS, call logs or files.</li>
        <li>Photos or media other than one image you deliberately pick as your avatar.</li>
        <li>Advertising identifiers, and we show no advertising.</li>
        <li>
          Payment or card details — the app is free and currently has no in-app purchases or
          subscriptions.
        </li>
        <li>Behavioural analytics and crash-reporting SDKs beyond the server logs above.</li>
      </ul>

      <h2>7. Why we use your information</h2>
      <table>
        <thead>
          <tr>
            <th>Purpose</th>
            <th>What is used</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Create your account, sign you in and keep your devices in sync</td>
            <td>Account details, sign-in tokens</td>
          </tr>
          <tr>
            <td>Run lessons, missions and pronunciation scoring</td>
            <td>Learning data, conversation text</td>
          </tr>
          <tr>
            <td>Generate Macao’s replies and corrections</td>
            <td>Conversation text, target language, level</td>
          </tr>
          <tr>
            <td>Show streaks, achievements and leaderboards</td>
            <td>Username, avatar, XP, country</td>
          </tr>
          <tr>
            <td>Keep the service secure and prevent abuse</td>
            <td>IP address, logs, account status</td>
          </tr>
          <tr>
            <td>Answer support requests and deletion requests</td>
            <td>Whatever you send us</td>
          </tr>
          <tr>
            <td>Meet legal, tax and regulatory obligations</td>
            <td>As required by law</td>
          </tr>
        </tbody>
      </table>
      <p>
        Where the law requires a legal basis, we rely on performance of our contract with you
        (running the app), our legitimate interests (security, abuse prevention, improving the
        curriculum using aggregated data) and, where applicable, your consent — which you can
        withdraw at any time by contacting us.
      </p>

      <h2>8. AI processing</h2>
      <p>
        Conversations are generated with Google Gemini through a server-side API. To produce a
        reply, we send the recent turns of the conversation together with your target language and
        level to Google. Google processes that text under its own API terms as our service provider.
        We do not use your conversations for advertising, and we do not publish them.
      </p>
      <p>
        Macao is a language tutor, not a person: replies can be inaccurate, and the conversation
        content is not reviewed by a human before you see it. Please do not send sensitive personal
        information — health details, financial details, identity documents or anyone else’s
        personal information — to the tutor.
      </p>

      <h2>9. Who we share information with</h2>
      <table>
        <thead>
          <tr>
            <th>Provider</th>
            <th>Role</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Google Firebase (Authentication, Cloud Firestore)</td>
            <td>Accounts and cloud storage of progress</td>
            <td>Email, name, hashed password, learning data</td>
          </tr>
          <tr>
            <td>Google Gemini API</td>
            <td>Generating replies and corrections</td>
            <td>Conversation text, target language, level</td>
          </tr>
          <tr>
            <td>Google speech recognition</td>
            <td>Converting speech to text when no offline pack is available</td>
            <td>Audio for that utterance</td>
          </tr>
          <tr>
            <td>Cloudinary</td>
            <td>Hosting profile photos</td>
            <td>The image you upload</td>
          </tr>
          <tr>
            <td>Render</td>
            <td>Hosting our API</td>
            <td>Requests and server logs</td>
          </tr>
          <tr>
            <td>Vercel</td>
            <td>Hosting this website</td>
            <td>Requests and server logs</td>
          </tr>
          <tr>
            <td>Law enforcement or regulators</td>
            <td>Only where legally required</td>
            <td>As narrow as the request allows</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>We do not sell your personal information</strong>, and we do not share it with
        advertisers or data brokers.
      </p>

      <h2>10. International transfers</h2>
      <p>
        Our providers store data in data centres outside {site.country}, mainly in the United
        States. Where required, transfers rely on the providers’ standard contractual clauses and
        equivalent safeguards for international data transfers.
      </p>

      <h2>11. How long we keep it</h2>
      <ul>
        <li>
          <strong>While your account exists</strong> — your profile and learning data are kept so
          the app can resume where you left off.
        </li>
        <li>
          <strong>When you delete your account</strong> — your profile, progress, checkpoints and
          leaderboard entries are deleted immediately, and the sign-in account is deleted with them.
        </li>
        <li>
          <strong>Backups</strong> — residual copies in provider backups are purged within 30 days.
        </li>
        <li>
          <strong>Security and server logs</strong> — kept for up to 90 days, then deleted or
          aggregated.
        </li>
        <li>
          <strong>Aggregated statistics</strong> — anonymous, non-identifying counts (for example
          “how many learners completed the airport mission”) may be kept indefinitely.
        </li>
      </ul>

      <h2>12. Security</h2>
      <p>
        Traffic between the app and our servers uses HTTPS/TLS. Passwords are hashed by Firebase
        Authentication. Database access rules restrict each learner’s profile and progress to that
        learner, our API requires a valid Firebase ID token on every request, and rate limits
        protect against abuse. No system is perfectly secure, so please use a unique password and
        tell us immediately if you suspect unauthorised access.
      </p>

      <h2>13. Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>
          <strong>Access</strong> the personal information we hold about you, and receive a copy.
        </li>
        <li>
          <strong>Correct</strong> inaccurate details — your name, username and photo are editable
          in the app; anything else can be corrected by email.
        </li>
        <li>
          <strong>Delete</strong> your account and data, either in the app or through the{" "}
          <a href="/delete-account">account deletion page</a>.
        </li>
        <li>
          <strong>Port</strong> your learning history to another service, in a machine-readable
          format.
        </li>
        <li>
          <strong>Object to or restrict</strong> certain processing, and withdraw consent where we
          rely on it.
        </li>
        <li>
          <strong>Complain</strong> to your local data-protection authority. If you are in{" "}
          {site.country}, that is the Data Protection Board of India; in the EU or UK, your national
          supervisory authority.
        </li>
      </ul>
      <p>
        Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> from the address on
        your account. We respond within 30 days, and we may ask you to confirm you control the
        account before acting on a request.
      </p>

      <h2>14. Children’s privacy</h2>
      <p>
        {site.appName} is intended for learners aged {site.minAge} and over and is not directed to
        children under {site.minAge}. We do not knowingly collect personal information from
        children under {site.minAge}. If you believe a child under {site.minAge} has created an
        account, email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> with the
        subject “Child account” and we will delete the account and its data within 7 days. See our{" "}
        <a href="/child-safety-standards">child safety standards</a> for more.
      </p>

      <h2>15. Cookies and this website</h2>
      <p>
        This website sets no cookies, runs no analytics and shows no advertising, so there is
        nothing to opt into and no cookie banner. Pages are served as static files; our host keeps
        ordinary access logs. The site loads web fonts from Google Fonts and Fontshare, which means
        those providers receive your IP address and browser details when the page renders. In the
        app, no advertising or analytics SDK is bundled.
      </p>

      <h2>16. Changes to this policy</h2>
      <p>
        If we change how we handle personal information we will update this page and its “last
        updated” date, and for material changes we will tell you in the app before the change takes
        effect. Continuing to use {site.appName} after an update means you accept the revised
        policy.
      </p>

      <h2>17. Contact</h2>
      <p>
        {site.developer} — {site.country}
        <br />
        Email: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
        <br />
        Account deletion: <a href="/delete-account">/delete-account</a>
        <br />
        General support: <a href="/contact">/contact</a>
      </p>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
