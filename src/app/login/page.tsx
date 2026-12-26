"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) {
          setError(data.error ?? "Unable to register.");
          setLoading(false);
          return;
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Ensure DATABASE_URL is connected and seeded.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Authentication request failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-md flex-col justify-center px-4 py-12">
      <div className="rounded-3xl border border-[#392653]/12 bg-white p-8 shadow-[0_24px_70px_-28px_rgba(57,38,83,0.25)]">
        <div className="text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#392653] text-[#E7BC72]">
            <Sparkles className="h-5 w-5" />
          </span>
          <h1 className="mt-4 font-serif text-2xl font-bold text-[#252035]">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-1 text-xs text-[#252035]/65">
            Save drafts, complete secure checkout, and manage your published 3D wishes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#392653]">Full Name</span>
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-3.5 py-2.5 text-sm focus:border-[#392653] focus:outline-none"
              />
            </label>
          )}
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#392653]">Email Address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-3.5 py-2.5 text-sm focus:border-[#392653] focus:outline-none"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#392653]">Password</span>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-3.5 py-2.5 text-sm focus:border-[#392653] focus:outline-none"
            />
          </label>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#392653] py-3 text-sm font-semibold text-white transition hover:bg-[#4e3472] disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-[#252035]/70">
          {mode === "login" ? (
            <>
              New to WishAlchemy?{" "}
              <button
                type="button"
                onClick={() => setMode("register")}
                className="font-semibold text-[#392653] underline"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-semibold text-[#392653] underline"
              >
                Sign in
              </button>
            </>
          )}
        </div>

        <p className="mt-6 text-center text-[11px] text-[#252035]/50">
          By continuing, you agree to our{" "}
          <Link href="/legal/terms" className="underline">Terms</Link> and{" "}
          <Link href="/legal/privacy" className="underline">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
