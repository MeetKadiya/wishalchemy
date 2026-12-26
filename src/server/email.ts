import { isResendConfigured } from "@/config/env";

export async function sendTransactionalEmail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ sent: boolean; reason?: string }> {
  if (!isResendConfigured()) {
    return { sent: false, reason: "Email provider not configured." };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM ?? "WishAlchemy <no-reply@wishalchemy.pages.dev>",
      to: [params.to],
      subject: params.subject,
      html: params.html,
    }),
  });

  if (!response.ok) {
    return { sent: false, reason: `Resend HTTP ${response.status}` };
  }
  return { sent: true };
}
