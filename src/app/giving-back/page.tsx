import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ProfileDialog from "@/components/ProfileDialog";
import { Profile } from "@/components/PeoplePage";
import { givingBack, ranchers } from "@/content/site";

export const metadata: Metadata = {
  title: "Giving Back",
  description:
    "Proceeds from The Virgil Two Eagle bison burger go toward our program supporting Native buffalo ranchers. Meet Virgil Two Eagle, Sr. and Lucille Contreras.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** handwritten note with its arrow pointing down at the burger, in the same hand as the rest of the site */
function BurgerNote({ text, className = "", arrowShift = 0 }: { text: string; className?: string; arrowShift?: number }) {
  return (
    <svg viewBox="0 0 300 120" aria-hidden="true" className={`pointer-events-none absolute z-10 overflow-visible text-[#5a3420] ${className}`}>
      <text className="hand note-fade" style={d(500)} fill="currentColor" fontSize="32" transform="rotate(-8 10 40)">
        <tspan x="10" y="42">{text}</tspan>
      </text>
      <g transform={`translate(${arrowShift} 0)`}>
      <path d="M150 54 Q142 72 154 88" pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "900ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M144 80 L154 88 L159 76" pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "1800ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export default function GivingBack() {
  const { hero, burger, people } = givingBack;
  const cards = people.cards
    .map((c) => ({ ...c, person: ranchers.team.find((t) => t.id === c.id) }))
    .filter((c) => c.person);

  return (
    <>
      <SmoothScroll />
      <Header home={false} />
      <main id="main">
        {/* hero. Desktop: prairie photo fading into a pencil sketch on the left, copy over the sketch.
            Phones: a tall version, photo on top fading into the sketch, copy over the sketch below it. */}
        <section aria-labelledby="gb-title" className="relative overflow-hidden border-b border-rust/50 bg-[#e2d0c2] md:bg-[#e5d2c4]">
          <Image
            src={hero.imageMobile}
            alt={hero.imageAlt}
            width={1122}
            height={1402}
            priority
            sizes="100vw"
            quality={86}
            className="absolute left-[-38vw] top-0 h-auto w-[142vw] max-w-none md:hidden"
          />
          <div className="absolute inset-0 hidden md:block">
            <Image src={hero.image} alt="" fill priority sizes="100vw" quality={86} className="object-cover object-[70%_88%]" />
          </div>
          <div className="relative min-h-[31.5rem] w-full px-[var(--gutter)] pb-12 pt-[66vw] md:flex md:min-h-0 md:h-[max(520px,min(38vw,calc(100svh-40px)))] md:items-center md:px-[max(var(--gutter),5vw)] md:pb-[clamp(4.5rem,8vw,8rem)] md:pt-[calc(var(--header-h)+1rem)]">
            <div className="max-w-[34rem] md:w-[50%] md:max-w-[48rem]">
              <p className="eyebrow text-rust" data-reveal>
                {hero.eyebrow}
              </p>
              <h1 id="gb-title" className="display mt-3 text-[clamp(1.9rem,8.4vw,2.5rem)] font-[640] leading-[1] tracking-[-0.025em] text-ink md:mt-4 md:whitespace-nowrap md:text-[clamp(2.8rem,5.2vw,5.4rem)]" data-reveal-group>
                {hero.headline.map((l, i) => (
                  <span key={l} className="line-mask">
                    <span style={d(i * 130)}>{l}</span>
                  </span>
                ))}
              </h1>
              <p className="mt-3 max-w-[15.5rem] [text-wrap:balance] text-[0.98rem] leading-[1.45] text-ink md:mt-5 md:max-w-[24rem] md:text-[1.15rem] md:leading-[1.5]" data-reveal style={d(250)}>
                {hero.intro}
              </p>
            </div>
          </div>
        </section>

        {/* the burger: photo with a handwritten note, then where the proceeds go */}
        <section id="bison-burger" aria-labelledby="gb-burger-title" className="surface-limewash relative overflow-clip">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[url(/people/limewash.webp)] bg-[length:1100px_auto] bg-repeat mix-blend-overlay" />
          <div className="relative md:flex md:min-h-[clamp(30rem,40vw,60rem)] md:items-center">
          {/* wider screens: the photo fills the left of the section from the page edge, feathered into the wall */}
          <figure className="absolute inset-y-0 left-0 hidden w-[64%] max-w-[86rem] md:block" data-reveal>
            <div className="absolute inset-0 [mask-composite:intersect] [mask-image:linear-gradient(to_right,#000_64%,transparent_97%),linear-gradient(to_bottom,transparent,#000_12%,#000_80%,transparent)]">
              <Image src={burger.image} alt={burger.imageAlt} fill sizes="64vw" quality={88} className="object-cover object-[65%_55%]" />
            </div>
            <BurgerNote text={burger.note} className="left-[max(var(--gutter),5vw)] top-[7%] w-[clamp(12rem,18vw,15rem)]" />
          </figure>
          <div className="relative flex w-full flex-col gap-6 px-[var(--gutter)] md:flex-row md:justify-end md:px-[max(var(--gutter),5vw)] md:py-[clamp(3rem,6vw,5rem)]">
            {/* phones: tall photo, full bleed, fading into the wall above and below */}
            <figure className="relative -mx-[var(--gutter)] mt-6 md:hidden" data-reveal>
              <BurgerNote text={burger.note} className="left-[5%] top-[2%] w-[16rem]" arrowShift={-55} />
              <div className="relative aspect-[6/5] [mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_84%,transparent)]">
                <Image src={burger.imageMobile} alt={burger.imageAlt} fill sizes="100vw" quality={88} className="object-cover object-[50%_62%]" />
              </div>
            </figure>
            {/* copy in the right column, left aligned */}
            <div className="pb-2 md:w-[41%] md:max-w-[42rem]">
              <p className="eyebrow text-rust" data-reveal>
                {burger.eyebrow}
              </p>
              <h2 id="gb-burger-title" className="display mt-3 text-[clamp(2.3rem,9.6vw,2.9rem)] font-[640] leading-[1] tracking-[-0.025em] text-ink md:mt-4 md:whitespace-nowrap md:text-[clamp(2.6rem,4.6vw,4.8rem)]" data-reveal style={d(80)}>
                {burger.headline.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
              <p className="display mt-3 text-[1.3rem] font-[560] text-rust md:text-[1.5rem]" data-reveal style={d(120)}>
                {burger.item} <span className="text-walnut/40">·</span> {burger.price}
              </p>
              <div className="mt-3 space-y-3 text-[1rem] leading-[1.6] text-ink md:max-w-[34rem]" data-reveal style={d(160)}>
                {burger.copy.map((c) => (
                  <p key={c}>{c}</p>
                ))}
              </div>
              {/* one number, set like the stat cards on the People pages */}
              <div className="mt-6 flex items-center gap-4 border-l-2 border-rust/50 pl-4" data-reveal style={d(240)}>
                <span className="display shrink-0 text-[clamp(2.4rem,4vw,3.2rem)] font-[430] leading-none text-rust">{burger.stat.value}</span>
                <span className="max-w-[18rem] text-[0.88rem] leading-[1.4] text-ink/90">{burger.stat.label}</span>
              </div>
              <a
                href={burger.cta.href}
                className="group mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-ink/60 px-5 text-[0.8rem] font-medium text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-cream"
                data-reveal
                style={d(340)}
              >
                {burger.cta.label}
                <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
          </div>

          {/* the ranchers it supports: centered header like the homepage sections, then a card per rancher */}
          <div id="the-ranchers" className="relative mx-auto max-w-[var(--container)] scroll-mt-24 px-[var(--gutter)] pb-[clamp(3.5rem,7vw,6rem)] pt-[clamp(2rem,4vw,3rem)] md:-mt-[clamp(1.5rem,4vw,4rem)] md:pt-0">
            {/* prairie grass ornament on a hairline */}
            <div className="flex items-end gap-[clamp(1rem,3vw,2.5rem)]" aria-hidden="true">
              <span className="mb-[0.6rem] h-px flex-1 bg-walnut/25" />
              <Image src="/giving-back/divider.webp" alt="" width={600} height={279} className="h-auto w-[clamp(11rem,22vw,17rem)] opacity-90" />
              <span className="mb-[0.6rem] h-px flex-1 bg-walnut/25" />
            </div>

            <header className="mx-auto mt-[clamp(1.75rem,3vw,2.5rem)] max-w-3xl text-center">
              <p className="eyebrow text-rust" data-reveal>
                {people.eyebrow}
              </p>
              <h2 className="display mt-3 text-[clamp(2.4rem,5.6vw,5rem)] font-[640] leading-[1] tracking-[-0.025em] text-ink md:mt-4" data-reveal style={d(80)}>
                {people.headline}
              </h2>
              <p className="mx-auto mt-4 max-w-[34rem] [text-wrap:balance] text-[1.02rem] leading-[1.6] text-ink/90" data-reveal style={d(160)}>
                {people.intro}
              </p>
            </header>

            <ul className="mx-auto mt-[clamp(3.5rem,6vw,5rem)] grid max-w-[62rem] gap-x-[clamp(1.5rem,3vw,2.75rem)] gap-y-16 md:grid-cols-2 min-[1200px]:mt-[clamp(2.5rem,4vw,3.5rem)]">
              {cards.map((c, i) => {
                const p = c.person!;
                return (
                  <li key={c.id} className="relative flex flex-col rounded-xl border border-walnut/15 bg-cream/45 px-[clamp(1.1rem,2.2vw,1.75rem)] pb-[clamp(1.5rem,2.4vw,2rem)] pt-[clamp(1.1rem,2.2vw,1.75rem)] shadow-[0_10px_30px_-18px_rgba(58,42,32,0.35)]" data-reveal style={d(120 + i * 140)}>
                    {/* their handwritten note from the profile. Phones and laptops: above the card, pointing down.
                        Wide screens: out in the margin beside the card, pointing in, like the notes on the People pages. */}
                    <svg viewBox="0 0 250 120" aria-hidden="true" className={`pointer-events-none absolute -top-[clamp(3.25rem,5vw,4rem)] w-[clamp(9.5rem,14vw,11.5rem)] overflow-visible text-[#5a3420] min-[1200px]:hidden ${i % 2 ? "left-[30%]" : "left-[4%]"}`}>
                      <text className="hand note-fade" style={d(500)} fill="currentColor" fontSize="30" transform={i % 2 ? "rotate(-6 70 40)" : "rotate(-6 10 40)"}>
                        <tspan x={i % 2 ? 70 : 10} y="40">{p.note[0]}</tspan>
                        <tspan x={i % 2 ? 94 : 34} y="72">{p.note[1]}</tspan>
                      </text>
                      {/* first card: arrow arcs out to the right and down to him; second card: the mirror image, out to the left and down to her */}
                      <path d={i % 2 ? "M72 60 Q24 56 20 112" : "M178 60 Q226 56 230 112"} pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "900ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <path d={i % 2 ? "M31 101 L20 112 L12 99" : "M219 101 L230 112 L238 99"} pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "1900ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {i % 2 ? (
                      <svg viewBox="0 0 210 150" aria-hidden="true" className="pointer-events-none absolute left-[calc(100%-0.6rem)] top-[9%] hidden w-[10.5rem] overflow-visible text-[#5a3420] min-[1200px]:block">
                        <text className="hand note-fade" style={d(500)} fill="currentColor" fontSize="30" transform="rotate(5 30 40)">
                          <tspan x="30" y="40">{p.note[0]}</tspan>
                          <tspan x="54" y="72">{p.note[1]}</tspan>
                        </text>
                        <path d="M100 92 Q78 132 12 124" pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "900ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                        <path d="M24 115 L12 124 L24 132" pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "1900ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 210 150" aria-hidden="true" className="pointer-events-none absolute right-[calc(100%-0.6rem)] top-[9%] hidden w-[10.5rem] overflow-visible text-[#5a3420] min-[1200px]:block">
                        <text className="hand note-fade" style={d(500)} fill="currentColor" fontSize="30" transform="rotate(-6 0 40)">
                          <tspan x="0" y="40">{p.note[0]}</tspan>
                          <tspan x="24" y="72">{p.note[1]}</tspan>
                        </text>
                        <path d="M120 92 Q140 132 200 124" pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "900ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                        <path d="M188 115 L200 124 L188 132" pathLength={1} className="draw-path" style={{ "--len": 1, "--d": "1900ms" } as React.CSSProperties} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    <div className="border border-walnut/50 p-[clamp(0.4rem,0.8vw,0.55rem)]">
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <Image src={p.image} alt={p.alt} fill sizes="(min-width: 768px) 30rem, 92vw" quality={88} className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-luxe)] hover:scale-[1.03]" />
                      </div>
                    </div>
                    <h3 className="display mt-6 text-[clamp(1.9rem,2.5vw,2.3rem)] font-[640] leading-[0.98] tracking-[-0.025em] text-ink md:whitespace-nowrap">{p.title ?? p.name}</h3>
                    {/* ranch or project first, then their role, in the pink tag like the People pages */}
                    <p className="mt-3 inline-block -rotate-1 self-start bg-blush px-4 py-1.5 text-[0.84rem] italic tracking-[0.02em] text-cream max-[440px]:px-3 max-[440px]:text-[0.7rem] max-[440px]:tracking-normal sm:text-[0.9rem]">
                      {/* the dot stays on the first line if a narrow phone has to wrap the tag */}
                      <span className="whitespace-nowrap">
                        {c.org}
                        <span aria-hidden="true" className="px-1.5 text-cream/70 max-[440px]:px-1">·</span>
                      </span>{" "}
                      <span className="whitespace-nowrap">{p.role}</span>
                    </p>
                    <p className="mt-4 max-w-[30rem] text-[0.98rem] leading-[1.6] text-ink md:mb-5">{c.blurb}</p>
                    {/* two numbers, set like the stat cards on the People pages */}
                    <dl className="mt-5 grid grid-cols-2 border-t border-walnut/20 pt-4 md:mt-auto">
                      {c.stats.map((st, k) => (
                        <div key={st.label} className={k ? "border-l border-walnut/25 pl-[clamp(0.9rem,1.6vw,1.25rem)]" : ""}>
                          <dt className="sr-only">{st.label}</dt>
                          <dd className="display text-[clamp(1.9rem,3vw,2.5rem)] font-[430] leading-none text-rust">{st.value}</dd>
                          <dd className="mt-1.5 text-[0.8rem] leading-[1.35] text-muted">{st.label}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-6">
                      <ProfileDialog name={p.name}>
                        <Profile p={p} inDialog idPrefix="dialog-" />
                      </ProfileDialog>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer home={false} />
    </>
  );
}
