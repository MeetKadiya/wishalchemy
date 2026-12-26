"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      setStatus("Please confirm consent to receive template updates.");
      return;
    }
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, consent }),
    });
    const data = (await res.json()) as { message?: string; error?: string };
    setStatus(data.message ?? data.error ?? "Subscribed!");
    if (res.ok) setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-6 max-w-md space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 rounded-full border border-[#392653]/20 bg-white px-4 py-2.5 text-sm text-[#252035] focus:border-[#392653] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-[#392653] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4e3472]"
        >
          Subscribe
        </button>
      </div>
      <label className="flex items-center justify-center gap-2 text-xs text-[#252035]/70">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="rounded border-[#392653]/30"
        />
        Send me occasional seasonal 3D template releases (unsubscribe anytime).
      </label>
      {status && <p className="text-center text-xs font-medium text-[#392653]">{status}</p>}
    </form>
  );
}
