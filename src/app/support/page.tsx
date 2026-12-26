"use client";

import { useState } from "react";

export default function SupportPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/support", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    });
    const data = (await res.json()) as { message?: string; error?: string };
    setStatus(data.message ?? data.error ?? "Submitted.");
    if (res.ok) {
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#392653]/12 bg-white p-8 shadow-sm">
        <h1 className="font-serif text-3xl font-bold text-[#252035]">Contact Support</h1>
        <p className="mt-2 text-sm text-[#252035]/70">
          Questions about an order, refund, template, or published wish? Send us a message.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-4 py-2.5 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-4 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-4 py-2.5 text-sm"
          />
          <textarea
            rows={5}
            required
            minLength={10}
            placeholder="How can we help?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-4 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="rounded-full bg-[#392653] px-7 py-3 text-sm font-semibold text-white hover:bg-[#4e3472]"
          >
            Send Message
          </button>
        </form>
        {status && (
          <p className="mt-4 rounded-xl bg-[#B8A4F4]/15 px-4 py-3 text-xs text-[#392653]">
            {status}
          </p>
        )}
      </div>
    </div>
  );
}
