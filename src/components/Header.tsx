"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ContactIcons from "./ContactIcons";
import SocialIcons from "./SocialIcons";
import { location, nav, navHref, order } from "@/content/site";

/** `home` is false on inner pages: section links point back to the homepage and the bar starts solid. */
export default function Header({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  // which phone menu item has its sub pages expanded
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const lastY = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  // a top item is current when you are on it or on one of its sub pages
  const isCurrent = (href: string, children?: { href: string }[]) => !home && (href === path || !!children?.some((c) => c.href === path));

  // Hide on a deliberate scroll down, reveal on a deliberate scroll up. Small deltas (trackpads, smooth-scroll
  // easing) only add to a running total, so the header never flickers between states mid-scroll.
  useEffect(() => {
    let raf = 0;
    let travel = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - lastY.current;
      lastY.current = y;
      setScrolled((was) => (was ? y > 16 : y > 48));
      if (y < 640) {
        travel = 0;
        setHidden(false);
        return;
      }
      if (dy === 0) return;
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (travel > 60) setHidden(true);
      else if (travel < -30) setHidden(false);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    lastY.current = window.scrollY;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) setSubOpen(null);
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-luxe)] will-change-transform ${
        hidden && !open ? "-translate-y-full" : ""
      } ${solid ? `bg-[#dbcbb8] ${open ? "shadow-none" : "shadow-[0_1px_0_rgba(42,37,31,0.08)]"}` : `${home ? "bg-[linear-gradient(90deg,#ccb9a9_0%,#cab7a8_20%,#cdbaaa_40%,#d6c0ad_55%,#dcc4ae_70%,#dfc8b1_85%,#d2bba7_100%)]" : "bg-transparent"} shadow-none md:bg-none md:bg-[#dbcbb8]/0`}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-cream focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div
        className={`relative mx-auto flex items-center px-[var(--gutter)] md:px-[max(var(--gutter),5vw)] transition-[height] duration-700 ease-[var(--ease-luxe)] ${
          scrolled ? "h-[68px]" : "h-[var(--header-h)]"
        }`}
      >
        <a href={home ? "#top" : "/"} className="text-cream [filter:drop-shadow(0_1px_2px_rgba(90,64,40,0.18))]" aria-label={home ? "Mr. Tallows, back to top" : "Mr. Tallows home"}>
          <Logo className={`transition-[width] duration-700 ease-[var(--ease-luxe)] ${scrolled ? "w-[64px]" : "w-[78px]"}`} />
        </a>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex w-max items-center gap-[clamp(1.1rem,2.2vw,2.25rem)]">
            {nav.map((item) => (
              <li key={item.href} className={item.children ? "group/sub relative" : undefined}>
                <a
                  href={navHref(item.href, home)}
                  aria-current={isCurrent(item.href, item.children) ? "page" : undefined}
                  className="nav-link inline-flex items-center gap-1.5 text-[0.74rem] font-semibold xl:text-[0.8rem] uppercase tracking-[0.16em] text-walnut transition-colors hover:text-forest"
                >
                  {item.label}
                  {item.children && (
                    <svg viewBox="0 0 10 6" aria-hidden="true" className="h-[0.35rem] w-[0.6rem] transition-transform duration-500 group-hover/sub:rotate-180 group-focus-within/sub:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 1l4 4 4-4" />
                    </svg>
                  )}
                </a>
                {/* sub pages: open on hover or when keyboard focus is inside */}
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-300 group-hover/sub:visible group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100">
                    <ul className="min-w-[13.5rem] rounded-xl border border-walnut/15 bg-cream/95 p-2 shadow-[0_14px_34px_-16px_rgba(58,42,32,0.45)] backdrop-blur-sm">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            aria-current={!home && c.href === path ? "page" : undefined}
                            className={`block whitespace-nowrap rounded-lg px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 hover:bg-[#e8dccd] hover:text-forest ${!home && c.href === path ? "text-forest" : "text-walnut"}`}
                          >
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <SocialIcons className="mr-2 hidden md:max-lg:flex min-[1380px]:flex" />
          <SocialIcons className="-mr-1 md:hidden" size="h-9 w-9" />
          <a href={order.href} className="btn btn-blush hidden !h-11 sm:inline-flex">
            {order.label}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="relative flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-px w-6 transition-[transform,background-color] duration-500 ${solid ? "bg-ink" : "bg-ink md:bg-cream"} ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-px w-6 transition-[transform,background-color] duration-500 ${solid ? "bg-ink" : "bg-ink md:bg-cream"} ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 bg-[#dbcbb8] ${scrolled ? "top-[68px] h-[calc(100svh-68px)]" : "top-[var(--header-h)] h-[calc(100svh-var(--header-h))]"} transition-[opacity,visibility] duration-700 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
        {...(!open && { inert: true })}
      >
        <nav aria-label="Mobile" className="flex h-full flex-col justify-between px-[var(--gutter)] pb-10 pt-12">
          <ul className="space-y-2">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                {item.children ? (
                  <>
                    {/* a parent with sub pages expands in place instead of linking */}
                    <button
                      type="button"
                      onClick={() => setSubOpen((v) => (v === item.href ? null : item.href))}
                      aria-expanded={subOpen === item.href}
                      aria-controls={`sub-${item.label.replace(/\s+/g, "-").toLowerCase()}`}
                      className="display flex w-full items-center gap-3 py-1.5 text-left text-[2.1rem] text-ink transition-transform duration-[900ms] ease-[var(--ease-luxe)]"
                      style={{ transform: open ? "none" : "translateY(110%)", transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                    >
                      {item.label}
                      <svg viewBox="0 0 12 8" aria-hidden="true" className={`mt-1 h-[0.55rem] w-[0.85rem] text-walnut transition-transform duration-500 ${subOpen === item.href ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 1.5l5 5 5-5" />
                      </svg>
                    </button>
                    <div
                      id={`sub-${item.label.replace(/\s+/g, "-").toLowerCase()}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-luxe)] ${subOpen === item.href ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                      {...(subOpen !== item.href && { inert: true })}
                    >
                      <ul className="overflow-hidden">
                        <li className="mb-2 mt-1 space-y-1 border-l border-walnut/25 pl-4">
                          {item.children.map((c) => (
                            <a
                              key={c.href}
                              href={c.href}
                              onClick={() => setOpen(false)}
                              aria-current={!home && c.href === path ? "page" : undefined}
                              className={`display block py-1 text-[1.35rem] ${!home && c.href === path ? "text-forest" : "text-walnut"}`}
                            >
                              {c.label}
                            </a>
                          ))}
                        </li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <a
                    href={navHref(item.href, home)}
                    onClick={() => setOpen(false)}
                    className="display block py-1.5 text-[2.1rem] text-ink transition-transform duration-[900ms] ease-[var(--ease-luxe)]"
                    style={{ transform: open ? "none" : "translateY(110%)", transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="space-y-6">
            <div className="h-px w-full bg-ink/15" />
            <div className="flex items-center justify-between">
              <p className="eyebrow text-muted">Opening soon in {location.region}</p>
              <ContactIcons size="h-11 w-11" />
            </div>
            <a href={order.href} onClick={() => setOpen(false)} className="btn btn-blush w-full justify-between">
              {order.label}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
