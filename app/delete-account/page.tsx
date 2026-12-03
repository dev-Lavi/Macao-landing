import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { SupportForm } from "@/components/support-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description:
    "How to delete your MacaoAI account and data: in-app steps, an email request option, what is deleted, what is kept briefly, and how long it takes.",
  alternates: { canonical: "/delete-account" },
};

const deleted = [
  "Your sign-in account (email address, password hash, linked Google account)",
  "Your profile: display name, username, email address, avatar and photo files",
  "Onboarding preferences: native language, target language, level, motivation, age group",
  "Learning progress: levels, lessons, missions, XP, stars, achievements and checkpoints",
  "Conversation checkpoints and saved AI Talk history",
  "Streaks, streak freezes, active days and fluency analytics",
  "Leaderboard entries and rank",
];

const kept = [
  "Provider backups, purged on a rolling basis within 30 days",
  "Security and server logs (IP address, timestamps, error traces), kept up to 90 days",
  "Anonymous aggregate counts that cannot identify you",
  "Records we are legally required to keep, if any apply",
];

export default function DeleteAccountPage() {
  return (
    <LegalShell
      current="delete-account"
      eyebrow="Support · Account"
      title="Delete your account and data"
      description={`You can delete your ${site.appName} account and everything attached to it, at any time and without contacting us. This page explains the in-app route, the email route, what is deleted, and how long it takes.`}
    >
      <h2>Option 1 — Delete from inside the app (fastest)</h2>
      <ol>
        <li>Open {site.appName} and sign in with the account you want to delete.</li>
        <li>Go to your <strong>Profile</strong> tab and open <strong>Settings</strong>.</li>
        <li>Scroll to the action links at the bottom of the settings screen.</li>
        <li>
          Tap <strong>DELETE MY ACCOUNT</strong>.
        </li>
        <li>
          Confirm by tapping <strong>Delete Permanent</strong> in the dialog. Read it first — the
          action cannot be undone.
        </li>
        <li>
          Your profile is deleted, the sign-in account is removed and you are signed out
          automatically.
        </li>
      </ol>
      <p>
        If the app cannot reach our servers (for example with no connection), the deletion will fail
        and you will see an error. Try again on a stable connection, or use the email option below.
      </p>

      <h2>Option 2 — Request deletion by email</h2>
      <p>
        Use this if you have uninstalled the app, changed phones, or cannot sign in. Email us from
        the address on the account, or use the form below, which opens a pre-filled draft in your
        mail app. If you no longer have access to that mailbox, tell us in the message and we will
        ask a few verification questions instead.
      </p>
      <SupportForm
        subjectPrefix="Account deletion request"
        topics={[
          "Delete my account and all data",
          "Delete specific data but keep my account",
          "I cannot sign in to my account",
          "Delete a child’s account",
        ]}
        submitLabel="Open deletion request"
        note="Prefer plain email? Write to us with the subject “Account deletion request” and the email address on your account."
      />
      <p>
        You can also write directly to{" "}
        <a href={`mailto:${site.supportEmail}?subject=Account%20deletion%20request`}>
          {site.supportEmail}
        </a>{" "}
        with:
      </p>
      <ul>
        <li>the email address you signed up with (and the Google address, if you used Google Sign-In);</li>
        <li>your username, if you remember it;</li>
        <li>whether you want the whole account deleted or only specific data.</li>
      </ul>

      <h2>What gets deleted</h2>
      <table>
        <thead>
          <tr>
            <th>Deleted permanently</th>
          </tr>
        </thead>
        <tbody>
          {deleted.map((item) => (
            <tr key={item}>
              <td>{item}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>What may be kept for a short while</h2>
      <table>
        <thead>
          <tr>
            <th>Retained, with a limit</th>
          </tr>
        </thead>
        <tbody>
          {kept.map((item) => (
            <tr key={item}>
              <td>{item}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>How long it takes</h2>
      <ul>
        <li>
          <strong>In-app deletion</strong> — immediate. Your profile and progress are gone as soon as
          the confirmation completes.
        </li>
        <li>
          <strong>Email requests</strong> — acknowledged within 2 business days and completed within
          7 days of verification.
        </li>
        <li>
          <strong>Backups</strong> — residual copies expire within 30 days; they are never restored
          to the live service.
        </li>
      </ul>

      <h2>Things worth knowing</h2>
      <ul>
        <li>
          <strong>Uninstalling the app does not delete your account.</strong> The account lives on
          our servers until you delete it here or in Settings.
        </li>
        <li>Deletion is permanent: progress, streaks and achievements cannot be restored.</li>
        <li>
          There is nothing to cancel — {site.appName} has no subscriptions or in-app purchases.
        </li>
        <li>
          Want to keep learning but remove some data? Choose “Delete specific data but keep my
          account” in the form, or ask us by email.
        </li>
        <li>
          Data already processed by Google (for example a conversation turn sent to Gemini) is
          subject to Google’s retention under its API terms; we stop sending anything once your
          account is closed.
        </li>
      </ul>

      <div className="legal-callout">
        <strong>Questions about a deletion request?</strong>
        Reply to the confirmation email, or start a new message at{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. Read more in our{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </div>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
