"use client";

/**
 * OrderConfirmation
 * Post-checkout thank-you page. Reads `?id={orderId}` from the URL, fetches
 * the order from /api/orders?id=..., and shows the customer a summary
 * with their reference number.
 *
 * Restyle Tailwind classes to match the brand voice.
 *
 * Drop this into app/order-confirmation/page.tsx.
 */

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, Mail } from 'lucide-react';

type OrderSummary = {
  id: string;
  status: 'placed' | 'paid' | 'pending';
  customer: { full_name: string; email: string };
  items: { name: string; quantity: number; variant?: string }[];
  subtotal_cents: number;
  currency: string;
};

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-page">
          <p className="text-sm uppercase tracking-[0.22em] text-ink-faint">Loading your order…</p>
        </main>
      }
    >
      <OrderConfirmation />
    </Suspense>
  );
}

function OrderConfirmation() {
  const params = useSearchParams();
  const orderId = params?.get('id') ?? '';

  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError('No order reference provided.');
      return;
    }
    let cancelled = false;

    // localStorage cache first — survives serverless cold-starts when the
    // backend isn't wired to Supabase yet. Falls through to the server
    // fetch when the cache miss (e.g. deep-link from an email).
    try {
      const cached = window.localStorage.getItem(`kodagen-order:${orderId}`);
      if (cached) {
        setOrder(JSON.parse(cached));
        return;
      }
    } catch { /* private mode — fall through to fetch */ }

    (async () => {
      try {
        const res = await fetch(`/api/orders?id=${encodeURIComponent(orderId)}`);
        if (!res.ok) throw new Error('Order not found');
        const data = await res.json();
        if (!cancelled) setOrder(data.order ?? null);
      } catch (err: any) {
        if (!cancelled) setError(err?.message ?? 'Could not load the order.');
      }
    })();
    return () => { cancelled = true; };
  }, [orderId]);

  const isPending = order?.status === 'pending';

  return (
    <main className="flex min-h-screen items-center justify-center bg-page py-16 pt-40">
      <div className="container mx-auto max-w-xl px-6 text-center lg:px-12">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-sand">
          {isPending ? (
            <Mail size={24} className="text-accent" />
          ) : (
            <Check size={24} className="text-accent" />
          )}
        </div>

        <h1 className="mb-4 font-title text-3xl font-light text-ink lg:text-4xl">
          {isPending ? 'We received your order.' : 'Thank you.'}
        </h1>

        <p className="mb-8 leading-relaxed text-ink-soft">
          {isPending
            ? "We have your details and will be in touch shortly to arrange payment and delivery."
            : "Your order is on the way. A confirmation has been sent to your email."}
        </p>

        {orderId && (
          <p className="mb-6 text-xs uppercase tracking-widest text-ink-faint">
            Reference: <span className="tabular-nums text-ink">{orderId.slice(0, 8).toUpperCase()}</span>
          </p>
        )}

        {error && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-100 px-4 py-3 rounded-sm mb-6">
            {error}
          </p>
        )}

        {order && order.items.length > 0 && (
          <div className="mb-8 rounded-md border border-border bg-surface px-6 py-5 text-left">
            <p className="mb-3 text-xs uppercase tracking-widest text-ink-faint">Your order</p>
            <ul className="space-y-2">
              {order.items.map((i, idx) => (
                <li key={idx} className="flex justify-between text-sm">
                  <span className="text-ink">
                    {i.name}{i.variant ? <span className="text-ink-faint"> · {i.variant}</span> : null}
                  </span>
                  <span className="text-ink-faint">×{i.quantity}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="inline-block rounded-full bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-page transition hover:brightness-110"
          >
            Continue browsing
          </Link>
          <Link
            href="/"
            className="link-underline inline-block px-2 py-3.5 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
