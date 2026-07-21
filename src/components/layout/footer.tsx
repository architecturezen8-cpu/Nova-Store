"use client";

import Link from "next/link";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
    window.setTimeout(() => setDone(false), 3500);
  };

  return (
    <footer className="bg-ink text-paper">
      {/* Newsletter */}
      <div className="border-b border-paper/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-6 px-6 py-16 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="max-w-md">
            <h3 className="font-serif text-3xl font-light leading-tight">
              Join the inner circle
            </h3>
            <p className="mt-2 text-sm text-paper/60">
              Be the first to receive new collections, private sales, and stories from the atelier.
            </p>
          </div>
          <form onSubmit={subscribe} className="w-full max-w-md">
            <div className="flex items-center gap-2 border-b border-paper/30 pb-2 transition-colors focus-within:border-paper/60">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full bg-transparent text-paper placeholder:text-paper/40 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 text-xs font-medium uppercase tracking-wide-2 text-paper transition-colors hover:text-gold"
              >
                {done ? "Subscribed ✓" : "Subscribe →"}
              </button>
            </div>
            <p
              className={`mt-2 text-left text-xs text-paper/50 transition-opacity ${done ? "opacity-100" : "opacity-0"}`}
            >
              Welcome — check your inbox for 10% off your first order.
            </p>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="md:col-span-2 lg:col-span-1">
          <Link href="/" className="font-serif text-2xl tracking-[0.2em] text-paper">
            NOVA
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/55">
            A global wardrobe for the modern citizen. Designed with purpose,
            crafted with care, and made to move with you.
          </p>
          <div className="mt-6 flex gap-3">
            {["IG", "PIN", "TT"].map((s) => (
              <a
                key={s}
                href="/"
                aria-label={s}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-[10px] font-medium text-paper/70 transition-colors hover:border-gold hover:text-gold"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-wide-2 text-paper/40">Shop</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
            <li><Link href="/shop" className="transition-colors hover:text-paper">All Products</Link></li>
            <li><Link href="/shop?category=Clothing" className="transition-colors hover:text-paper">Clothing</Link></li>
            <li><Link href="/shop?category=Shoes" className="transition-colors hover:text-paper">Shoes</Link></li>
            <li><Link href="/shop?collection=featured" className="transition-colors hover:text-paper">Collections</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-wide-2 text-paper/40">Help</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
            <li><Link href="/about" className="transition-colors hover:text-paper">About</Link></li>
            <li><Link href="/shipping" className="transition-colors hover:text-paper">Shipping & Returns</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-paper">Contact</Link></li>
            <li><Link href="/privacy" className="transition-colors hover:text-paper">Privacy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-wide-2 text-paper/40">The House</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
            <li><span className="text-paper/70">We ship worldwide</span></li>
            <li><span className="text-paper/70">Free returns within 30 days</span></li>
            <li className="flex gap-1.5 pt-1">
              {["Visa", "MC", "Amex"].map((p) => (
                <span key={p} className="rounded border border-paper/15 px-1.5 py-0.5 text-[10px] text-paper/60">
                  {p}
                </span>
              ))}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-paper/50 lg:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Nova Atelier. All rights reserved.</p>
          <p>Free global shipping on orders over $200.</p>
        </div>
      </div>
    </footer>
  );
}
