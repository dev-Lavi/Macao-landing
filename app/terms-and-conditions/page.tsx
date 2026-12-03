import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The agreement between you and MacaoAI: eligibility, account responsibilities, acceptable use, AI content, intellectual property, liability and governing law.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalShell
      current="terms-and-conditions"
      eyebrow="Legal · Terms"
      title="Terms & Conditions"
      description={`These terms govern your use of the ${site.appName} Android app and this website. They are written to be read, not to hide things — if something is unclear, email us before you rely on it.`}
    >
      <h2>1. Agreement</h2>
      <p>
        By downloading, installing or using {site.appName} (the “app”) or this website, you agree to
        these terms and to our <a href="/privacy-policy">Privacy Policy</a>. If you do not agree,
        please do not use the app. The app is distributed through Google Play, so Google’s Play
        Terms of Service also apply to the download itself.
      </p>
      <p>
        The app is provided by <strong>{site.developer}</strong>, {site.country} (“we”, “us”).
      </p>

      <h2>2. Who may use {site.appName}</h2>
      <ul>
        <li>
          You must be at least <strong>{site.minAge} years old</strong>. If you are below the age of
          digital consent in your country, a parent or guardian must agree to these terms for you.
        </li>
        <li>You must be able to form a binding contract with us under the law where you live.</li>
        <li>
          You must not be barred from using the service under the laws of {site.country} or any
          other applicable jurisdiction.
        </li>
      </ul>

      <h2>3. Your account</h2>
      <ul>
        <li>You need an account to use the app; you can sign up with email and password or with Google.</li>
        <li>Give accurate information, and keep it up to date.</li>
        <li>
          Keep your credentials private. You are responsible for activity that happens under your
          account, so tell us promptly at{" "}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> if you think someone else
          has access.
        </li>
        <li>One account per person. Do not share, sell or transfer an account.</li>
        <li>
          We may suspend or close accounts that breach these terms; you can close your own account
          at any time through the <a href="/delete-account">deletion page</a>.
        </li>
      </ul>

      <h2>4. Licence to use the app</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable, revocable licence to install and
        use {site.appName} on a device you own or control, for your own non-commercial learning. You
        may not copy, modify, distribute, sell, sublicense, reverse engineer or attempt to extract
        source code from the app, or use it to build a competing product, except where such
        restrictions are prohibited by law.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Break any law, or infringe anyone’s rights, while using the app.</li>
        <li>
          Harass, threaten, impersonate or abuse anyone — including in your username, avatar,
          leaderboard presence or anything you send to the tutor.
        </li>
        <li>
          Attempt to make the tutor produce hateful, sexual, violent or otherwise harmful content,
          or use it to generate material you intend to publish as if it were human-authored.
        </li>
        <li>
          Scrape, crawl or automate access to the app or our API, or interfere with rate limits,
          authentication or other security features.
        </li>
        <li>
          Upload malware, attempt to gain access to other learners’ data, or probe the service for
          vulnerabilities without written permission.
        </li>
        <li>
          Resell the service, or use it to provide paid tuition to third parties, without our
          written agreement.
        </li>
      </ul>
      <p>
        Our <a href="/community-guidelines">Community Guidelines</a> explain how these rules apply
        to learner-visible content.
      </p>

      <h2>6. AI-generated content</h2>
      <p>
        Macao’s replies, corrections, translations and scores are generated automatically, partly
        by third-party AI models. They can be wrong, incomplete or unnatural, and they are not
        reviewed by a human before you see them. Use them as practice, not as an authority: nothing
        in the app is certified translation, professional language assessment, or medical, legal,
        financial or safety advice. Do not rely on the app for safety-critical communication.
      </p>
      <p>
        We may change, upgrade or retire the models behind the tutor at any time, and features,
        topics, missions and languages may change or be withdrawn.
      </p>

      <h2>7. Your content</h2>
      <p>
        You keep ownership of the messages you write or speak and of the photos you upload. You
        grant us a worldwide, non-exclusive, royalty-free licence to host, store, process and
        display that content solely to operate the app for you — for example to generate replies,
        keep your progress in sync and show your avatar on a leaderboard. You confirm you have the
        rights to anything you upload, and that your content does not break the law or anyone
        else’s rights.
      </p>
      <p>
        If you send us feedback or a bug report, we may use it to improve the product without
        obligation to you.
      </p>

      <h2>8. Our intellectual property</h2>
      <p>
        The app, the {site.appName} name and logo, Macao the owl, the curriculum, the situation
        missions, the illustrations and the source code are owned by us or licensed to us and are
        protected by copyright and trademark law. These terms give you no right to use our branding.
      </p>

      <h2>9. Price and future paid features</h2>
      <p>
        {site.appName} is currently free and has no in-app purchases or subscriptions, so there is
        nothing to refund and no subscription to cancel. If we introduce paid features, we will
        publish the price, the billing terms and a refund policy before they go on sale, and any
        purchase made through Google Play will be handled under Google Play’s billing and refund
        rules.
      </p>

      <h2>10. Third-party services</h2>
      <p>
        The app depends on services from Google (Firebase Authentication, Cloud Firestore, Gemini,
        speech recognition) and Cloudinary. Your use of those components is also subject to the
        providers’ own terms. We are not responsible for outages or acts of third parties, but we do
        choose our providers carefully and keep the data we send them to a minimum.
      </p>

      <h2>11. Availability and changes</h2>
      <p>
        The app is offered “as available”. We may release updates, change features, or discontinue
        the service or a language, and we do not guarantee uninterrupted availability — maintenance,
        provider outages and network conditions can interrupt it. Where we discontinue the service
        entirely, we will give reasonable notice in the app and a way to retrieve your learning
        data.
      </p>

      <h2>12. Termination</h2>
      <ul>
        <li>
          <strong>You</strong> may stop using the app at any time, and delete your account from
          Settings or through the <a href="/delete-account">deletion page</a>.
        </li>
        <li>
          <strong>We</strong> may suspend or terminate access if you materially breach these terms,
          if required by law, or to protect other learners or the service. Where practical we will
          tell you why and give you a chance to respond.
        </li>
        <li>
          On termination your licence ends and your data is deleted as described in the Privacy
          Policy. Sections 6 to 8 and 13 to 16 survive termination.
        </li>
      </ul>

      <h2>13. Disclaimers</h2>
      <p>
        To the fullest extent permitted by law, the app is provided <strong>“as is”</strong> and{" "}
        <strong>“as available”</strong>, without warranties of any kind, express or implied,
        including fitness for a particular purpose, accuracy, or non-infringement. We do not
        promise that you will reach any particular language level, pass an exam, or that any lesson,
        translation or score is error-free.
      </p>

      <h2>14. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for indirect, incidental, special,
        consequential or punitive damages, or for lost profits, lost data, lost learning progress or
        loss of goodwill, arising from your use of the app. Our total aggregate liability for any
        claim relating to the app is limited to the greater of (a) the amount you paid us in the
        twelve months before the claim, which is currently zero, and (b) INR 1,000.
      </p>
      <p>
        Nothing in these terms limits liability that cannot be limited by law, including liability
        for death or personal injury caused by negligence, or for fraud. If you are a consumer,
        you keep all mandatory rights granted by the law of your country of residence.
      </p>

      <h2>15. Indemnity</h2>
      <p>
        You agree to indemnify us against claims, damages and reasonable costs arising from your
        breach of these terms, your misuse of the app, or content you upload that infringes someone
        else’s rights.
      </p>

      <h2>16. Governing law and jurisdiction</h2>
      <p>
        These terms are governed by the laws of <strong>{site.country}</strong>, without regard to
        conflict-of-law rules. Before starting formal proceedings, please email{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> so we can try to resolve the
        issue informally within 30 days. If that fails, the courts of {site.country} have exclusive
        jurisdiction, except that consumers may bring proceedings in their country of residence
        where local law gives them that right.
      </p>

      <h2>17. Changes to these terms</h2>
      <p>
        We may update these terms as the app evolves. The “last updated” date below always shows the
        current version, and material changes will be announced in the app before they take effect.
        If you keep using {site.appName} after a change, you accept the updated terms.
      </p>

      <h2>18. Contact</h2>
      <p>
        {site.developer} — {site.country}
        <br />
        Email: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
        <br />
        Support and FAQ: <a href="/contact">/contact</a> · <a href="/faq">/faq</a>
      </p>

      <p className="legal-updated">
        Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>.
      </p>
    </LegalShell>
  );
}
