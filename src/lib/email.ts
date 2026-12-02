import "server-only";

/** Transactional order email via Resend. Deliberately a no-op until the
 * server is configured (RESEND_API_KEY + ORDER_EMAIL_FROM on Railway), so
 * checkout and webhooks never break because email is not set up yet. */
export async function sendOrderEmail(input: { to: string; subject: string; html: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? process.env.ORDER_EMAIL_FROM;
  if (!apiKey || !from || !input.to) return false;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: input.to, subject: input.subject, html: input.html }),
    });
    if (!response.ok) {
      console.error("[email] send failed", response.status, await response.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (reason) {
    console.error("[email] send error", reason);
    return false;
  }
}

export function orderConfirmationEmail(input: { trackUrl: string }): { subject: string; html: string } {
  return {
    subject: "Your Wear The Risk order is confirmed",
    html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#111;">
  <h1 style="font-size:24px;margin:0 0 12px;">Thank you for your order.</h1>
  <p style="font-size:15px;line-height:1.6;margin:0 0 20px;">Your payment is confirmed and your order is being prepared. You can follow its production and delivery status any time on your personal tracking page — no account needed:</p>
  <p style="margin:0 0 20px;"><a href="${input.trackUrl}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;">Track your order</a></p>
  <p style="font-size:13px;line-height:1.6;color:#555;margin:0;">Keep this email — the link above is your key to the tracking page. We will also email you when your order ships.</p>
</div>`,
  };
}
