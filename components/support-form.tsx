"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type SupportFormProps = {
  /** Prefix used in the email subject, e.g. "Account deletion request". */
  subjectPrefix: string;
  topics: string[];
  defaultTopic?: string;
  submitLabel?: string;
  /** Extra sentence shown above the fields. */
  note?: string;
};

const fieldClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-brown placeholder:text-brown-40 focus:border-brown/40 focus:outline-none";

export function SupportForm({
  subjectPrefix,
  topics,
  defaultTopic,
  submitLabel = "Create email draft",
  note,
}: SupportFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(defaultTopic ?? topics[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = [
      `Topic: ${topic}`,
      `Name: ${name || "—"}`,
      `Account email: ${email || "—"}`,
      "",
      message,
      "",
      "—",
      `Sent from ${site.website}`,
    ].join("\n");

    const query = new URLSearchParams({ subject: `${subjectPrefix}: ${topic}`, body });
    window.location.href = `mailto:${site.supportEmail}?${query.toString().replace(/\+/g, "%20")}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="not-prose rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="support-name" className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-brown-60">
            Your name
          </label>
          <input
            id="support-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={`mt-2 ${fieldClass}`}
            placeholder="Lavi Sharma"
          />
        </div>
        <div>
          <label htmlFor="support-email" className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-brown-60">
            Email on your account
          </label>
          <input
            id="support-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={`mt-2 ${fieldClass}`}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="support-topic" className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-brown-60">
          Topic
        </label>
        <select
          id="support-topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          className={`mt-2 ${fieldClass}`}
        >
          {topics.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="support-message" className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-brown-60">
          Message
        </label>
        <textarea
          id="support-message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`mt-2 ${fieldClass} resize-y`}
          placeholder="Tell us what you need. If this is an account request, include the email address you signed up with."
        />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[12px] leading-relaxed text-brown-60">
          {note ?? "This form opens a pre-filled draft in your own email app — nothing is stored on this site."}
        </p>
        <button type="submit" className="btn btn-brown h-12 shrink-0 px-6 py-0 text-[15px]">
          {submitLabel}
        </button>
      </div>

      {sent ? (
        <p role="status" className="mt-4 rounded-xl border border-[#CFE8D9] bg-[#EAF6EF] px-4 py-3 text-[13px] font-medium text-[#256B45]">
          Your email app should have opened with the draft. If nothing happened, email{" "}
          <a className="underline underline-offset-2" href={`mailto:${site.supportEmail}`}>
            {site.supportEmail}
          </a>{" "}
          directly.
        </p>
      ) : null}
    </form>
  );
}
