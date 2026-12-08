"use client";

import { useRef } from "react";

/** A "Read more" button that opens a person's full profile in a dialog. The profile itself is passed in as children. */
export default function ProfileDialog({ name, children }: { name: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  const open = () => {
    const d = ref.current;
    if (!d) return;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    // play the profile's reveal animations now that it is on screen
    d.querySelectorAll("[data-reveal], [data-reveal-group], .rule-draw").forEach((el) => el.classList.add("is-in"));
    d.querySelector<HTMLElement>("[data-scroll]")?.scrollTo(0, 0);
    fit();
  };

  // wider screens: if the profile is still a little taller than the screen, shrink it to fit so nothing needs scrolling
  const fit = () => {
    const scroller = ref.current?.querySelector<HTMLElement>("[data-scroll]");
    const inner = scroller?.querySelector<HTMLElement>("[data-fit]");
    if (!scroller || !inner) return;
    inner.style.zoom = "";
    if (window.innerWidth < 768) return;
    for (let k = 0; k < 2 && scroller.scrollHeight > scroller.clientHeight + 1; k++) {
      const z = (Number(inner.style.zoom) || 1) * (scroller.clientHeight / scroller.scrollHeight);
      inner.style.zoom = String(Math.max(0.75, z * 0.99));
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="group inline-flex h-10 items-center gap-2 rounded-full border border-ink/60 px-5 text-[0.8rem] font-medium text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-cream"
      >
        Read more
        <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">
          &rarr;
        </span>
        <span className="sr-only"> about {name}</span>
      </button>
      <dialog
        ref={ref}
        aria-label={`About ${name}`}
        data-lenis-prevent
        onClose={() => (document.documentElement.style.overflow = "")}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-auto w-[min(76rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-[14px] bg-transparent p-0 backdrop:bg-walnut-deep/55 backdrop:backdrop-blur-[2px] open:animate-[dialog-in_0.7s_var(--ease-luxe)]"
      >
        <div data-scroll className="surface-limewash relative max-h-[calc(100svh-1.5rem)] overflow-y-auto overscroll-contain rounded-[14px] px-[clamp(1.25rem,4vw,3.5rem)] pb-[clamp(2rem,4vw,3rem)] pt-[clamp(0.5rem,1.5vw,1rem)]">
          <div className="sticky top-0 z-20 flex justify-end">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-walnut/30 bg-cream/90 text-walnut-deep shadow-[0_2px_10px_-4px_rgba(31,23,18,0.35)] transition-colors duration-500 hover:border-forest hover:bg-forest hover:text-cream"
            >
              <svg width="12" height="12" viewBox="0 0 11 11" aria-hidden="true">
                <path d="M1 1l9 9M10 1l-9 9" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>
          <div data-fit className="-mt-10">{children}</div>
        </div>
      </dialog>
    </>
  );
}
