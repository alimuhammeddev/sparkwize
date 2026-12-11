"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/logo";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";

const ease = [0.16, 1, 0.3, 1] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  // The menu is tied to the path it was opened on, so it closes itself on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    const root = document.documentElement;
    if (open) root.dataset.menuOpen = "true";
    else delete root.dataset.menuOpen;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      delete root.dataset.menuOpen;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const indicatorTarget = hovered ?? nav.find((n) => isActive(pathname, n.href))?.href ?? null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 ease-out-expo ${
        scrolled || open ? "border-b border-white/8 bg-ink py-3" : "border-b border-transparent py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Logo onClick={() => setOpenOn(null)} />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    onBlur={() => setHovered(null)}
                    aria-current={active ? "page" : undefined}
                    className={`relative block px-4 py-2 text-[0.92rem] transition-colors duration-300 ${
                      active ? "text-bone" : "text-mist hover:text-bone"
                    }`}
                  >
                    {item.label}
                    {indicatorTarget === item.href && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-spark"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phone.href}
            className="group hidden items-center gap-3 rounded-full bg-spark py-2 pl-2 pr-5 text-ink transition-colors duration-300 hover:bg-[#ffc24d] sm:inline-flex"
          >
            <span className="relative grid size-8 place-items-center rounded-full bg-ink text-spark">
              <span className="absolute inset-0 rounded-full bg-ink animate-pulse-ring" aria-hidden="true" />
              <Phone className="relative size-3.5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] opacity-70">24/7 Emergency</span>
              <span className="text-sm font-semibold tracking-tight">{site.phone.display}</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-white/15 text-bone transition-colors hover:border-white/40 md:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-69px)] overflow-y-auto bg-ink md:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
              <ul className="border-t border-white/10">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease, delay: 0.1 + i * 0.05 }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenOn(null)}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="flex items-center justify-between py-5 font-display text-3xl font-semibold tracking-tight"
                    >
                      <span className={isActive(pathname, item.href) ? "text-spark" : ""}>{item.label}</span>
                      <ArrowUpRight className="size-5 text-mist" aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <p className="eyebrow mt-8 text-mist">Services</p>
              <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      onClick={() => setOpenOn(null)}
                      className="text-[0.95rem] text-bone/80 hover:text-spark"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto grid gap-3 pt-10">
                <a
                  href={site.phone.href}
                  className="flex items-center justify-center gap-3 rounded-full bg-spark py-4 font-semibold text-ink"
                >
                  <Phone className="size-4" aria-hidden="true" /> Call {site.phone.display}
                </a>
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-full border border-white/20 py-4 font-medium"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> Message us on WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
