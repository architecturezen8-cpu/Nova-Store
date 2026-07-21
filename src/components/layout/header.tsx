"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X, Search, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/components/cart/cart-context";
import { useUser } from "@/components/auth/user-provider";
import { useFavorites } from "@/components/favorites/favorites-context";
import { NotificationBell } from "@/components/auth/notification-bell";
import { cn } from "@/lib/utils";
import { useRouter, usePathname } from "next/navigation";
import { User as UserIcon } from "lucide-react";

const ANNOUNCEMENTS = [
  "Complimentary worldwide shipping over $200",
  "Free 30-day returns",
  "New Season — The Spring / Summer Edit has arrived",
  "Members earn rewards on every order",
];

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/shop?collection=featured" },
  { label: "About", href: "/about" },
];

export function Header() {
  const { itemCount, openCart } = useCart();
  const { user, loading } = useUser();
  const { count: favCount } = useFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(query.trim() ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
  };

  return (
    <>
      {/* Announcement marquee */}
      <div className="relative overflow-hidden bg-ink text-paper">
        <div className="flex w-max animate-marquee gap-0 py-2.5 will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {ANNOUNCEMENTS.map((a) => (
                <span key={a} className="flex items-center gap-3 px-6 text-[11px] uppercase tracking-wide-2 text-paper/80">
                  {a}
                  <span className="text-gold/60">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-ink/10 bg-paper/85 shadow-[0_1px_0_rgba(27,24,19,0.06)] backdrop-blur-xl"
            : "border-b border-transparent bg-paper/60 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-6 lg:px-10">
          {/* Left nav (desktop) + mobile toggle */}
          <div className="flex flex-1 items-center">
            <button
              className="flex h-10 w-10 items-center justify-center text-ink md:hidden"
              onClick={() => setMobileOpen((s) => !s)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <nav className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="link-underline text-[12.5px] uppercase tracking-wide-2 text-ink/70 transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center logo */}
          <Link
            href="/"
            className="font-serif text-[26px] font-medium tracking-[0.22em] text-ink"
            aria-label="Nova home"
          >
            NOVA
          </Link>

          {/* Right: search + cart */}
          <div className="flex flex-1 items-center justify-end gap-1">
            <form onSubmit={onSearch} className="hidden items-center lg:flex">
              <div className="flex items-center rounded-full border border-ink/15 px-3 py-1.5 transition-colors focus-within:border-ink/40">
                <Search className="h-3.5 w-3.5 text-stone-luxe" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  className="w-20 bg-transparent px-2 text-sm text-ink placeholder:text-stone-400 focus:outline-none"
                />
              </div>
            </form>

            {/* Notification bell */}
            <NotificationBell />

            {/* Account */}
            <div className="relative">
              <button
                onClick={() => setAccountOpen((o) => !o)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5"
                aria-label="Account"
              >
                {user ? (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-medium text-paper">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                ) : (
                  <UserIcon className="h-[18px] w-[18px]" />
                )}
              </button>
              <AnimatePresence>
                {accountOpen && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    onMouseLeave={() => setAccountOpen(false)}
                    className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-2xl"
                  >
                    {user ? (
                      <div className="py-1">
                        <div className="border-b border-ink/8 px-4 py-3">
                          <p className="text-sm font-medium text-ink">{user.name}</p>
                          <p className="truncate text-xs text-stone-500">{user.email}</p>
                        </div>
                        <Link href="/account" className="block px-4 py-2.5 text-sm text-ink/80 hover:bg-ink/5">My orders</Link>
                        <Link href="/track" className="block px-4 py-2.5 text-sm text-ink/80 hover:bg-ink/5">Track an order</Link>
                        <button
                          onClick={async () => {
                            await fetch("/api/auth/logout", { method: "POST" });
                            window.location.href = "/";
                          }}
                          className="block w-full px-4 py-2.5 text-left text-sm text-wine hover:bg-wine/5"
                        >
                          Sign out
                        </button>
                      </div>
                    ) : (
                      <div className="py-1">
                        <Link href="/account/login" className="block px-4 py-2.5 text-sm text-ink/80 hover:bg-ink/5">Sign in</Link>
                        <Link href="/account/signup" className="block px-4 py-2.5 text-sm text-ink/80 hover:bg-ink/5">Create account</Link>
                        <div className="my-1 border-t border-ink/8" />
                        <Link href="/track" className="block px-4 py-2.5 text-sm text-ink/80 hover:bg-ink/5">Track an order</Link>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Favorites */}
            <Link
              href="/favorites"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5"
              aria-label="Favorites"
            >
              <Heart className="h-[18px] w-[18px]" />
              {favCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-wine px-1 text-[9px] font-semibold text-paper">
                  {favCount}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              className="relative flex h-10 items-center gap-1.5 rounded-full px-2.5 text-ink transition-colors hover:bg-ink/5"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-bronze px-1 text-[10px] font-semibold text-paper"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              className="absolute left-0 top-0 h-[100dvh] w-[82%] max-w-sm bg-paper p-6 shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-xl tracking-[0.2em] text-ink">NOVA</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center text-ink">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={onSearch} className="mt-6">
                <div className="flex items-center rounded-full border border-ink/15 px-4 py-2.5">
                  <Search className="h-4 w-4 text-stone-luxe" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search the collection"
                    className="w-full bg-transparent px-2 text-sm text-ink placeholder:text-stone-400 focus:outline-none"
                  />
                </div>
              </form>
              <ul className="mt-6 space-y-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="block border-b border-ink/8 py-3 font-serif text-lg text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-3 text-[11px] uppercase tracking-wide-2 text-stone-400">Account</li>
                <li>
                  <Link
                    href={user ? "/account" : "/account/login"}
                    className="block border-b border-ink/8 py-3 font-serif text-lg text-ink"
                  >
                    {user ? "My orders" : "Sign in"}
                  </Link>
                </li>
                <li>
                  <Link href="/track" className="block border-b border-ink/8 py-3 font-serif text-lg text-ink">
                    Track an order
                  </Link>
                </li>
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
