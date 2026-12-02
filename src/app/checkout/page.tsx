"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useAuth, useCart } from "@/components/providers";

export default function CheckoutPage() {
  const { user, loading: authLoading } = useAuth();
  const { items, subtotal } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() };
      if (user) headers.Authorization = `Bearer ${await user.getIdToken(true)}`;
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers,
        body: JSON.stringify({ items: items.map(({ productId, variantId, quantity }) => ({ productId, variantId, quantity })) }),
      });
      const responseText = await response.text();
      let data: { url?: string; error?: string } = {};
      if (responseText) {
        try { data = JSON.parse(responseText) as typeof data; }
        catch { console.error("[checkout] non-JSON response", { status: response.status, contentType: response.headers.get("content-type") }); }
      }
      if (!responseText) throw new Error(`Checkout server returned an empty response (${response.status}). Please try again.`);
      if (!response.ok || !data.url) throw new Error(data.error ?? "Checkout could not be started.");
      window.location.assign(data.url);
    } catch (reason) {
      console.error("[checkout] payment start failed", reason);
      setError(reason instanceof Error ? reason.message : "Checkout could not be started. Please try again.");
      setBusy(false);
    }
  }

  if (authLoading) return <main className="min-h-[70vh] px-6 py-20 text-center">Loading checkout…</main>;
  if (!items.length) return <main className="min-h-[70vh] px-6 py-24 text-center"><h1 className="text-3xl font-black">Your cart is empty</h1><Link href="/#shop" className="mt-5 inline-flex rounded bg-emerald-700 px-6 py-3 font-bold text-white">Shop now</Link></main>;

  return <main className="checkout-page">
    <h1>Checkout</h1>
    {error && <p className="checkout-error" role="alert">{error}</p>}
    <form onSubmit={submit} className="checkout-layout">
      <section className="checkout-address">
        <header><div><small>Secure delivery</small><h2>Shipping details</h2></div></header>
        {user
          ? <p className="checkout-email">Signed in as {user.email}</p>
          : <p className="checkout-email">Checking out as a guest — no account needed. Prefer one? <Link href="/login?next=/checkout" className="text-link">Sign in</Link> (optional)</p>}
        <div className="mt-8 rounded-none border border-black/10 bg-[#f0efe7] p-7">
          <h3 className="text-xl font-black">Enter your address once, securely at Stripe</h3>
          <p className="mt-3 leading-7 text-black/60">After you continue, Stripe will collect and validate your email, delivery address and phone number together with payment. That confirmed address is sent automatically to our Printify production partner after successful payment, and we email you a personal tracking link for your order.</p>
          <ul className="mt-6 space-y-3 text-sm font-bold"><li>✓ Secure Stripe-hosted checkout</li><li>✓ Canada and United States delivery</li><li>✓ Automatic production after confirmed payment</li><li>✓ Live production status and tracking on your personal order page</li></ul>
        </div>
      </section>
      <aside className="checkout-summary"><h2>Order summary</h2><div>{items.map((item) => <p key={`${item.productId}-${item.variantId}`}><span>{item.quantity} × {item.title}</span><strong>${((item.price * item.quantity) / 100).toFixed(2)}</strong></p>)}</div><footer><span>Subtotal</span><strong>${(subtotal / 100).toFixed(2)}</strong></footer><small>Secure payment, delivery address, shipping and applicable taxes are completed at Stripe.</small><button disabled={busy}>{busy ? "Opening secure checkout…" : "Continue to secure payment"}</button></aside>
    </form>
  </main>;
}
