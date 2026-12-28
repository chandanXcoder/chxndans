"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero, site } from "@/lib/content";
import Button from "./ui/Button";
import { techIcons } from "./illustrations/techIcons";

const stack = [
  techIcons.react,
  techIcons.next,
  techIcons.typescript,
  techIcons.node,
  techIcons.flutter,
  techIcons.firebase,
  techIcons.mongodb,
  techIcons.tailwind,
  techIcons.github,
];

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-line > span", {
          yPercent: 110,
          duration: 1.3,
          stagger: 0.12,
        })
          .from(
            ".hero-fade",
            { y: 24, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            ".hero-orb",
            { scale: 0.6, opacity: 0, duration: 2, ease: "power2.out" },
            0,
          )
          .from(".hero-frame", { y: 48, opacity: 0, duration: 1.2 }, 0.2)
          // the portrait rises out of the panel; its wrapper clips everything below
          .from(".hero-cut img", { yPercent: 60, opacity: 0, duration: 1.4 }, 0.45)
          .fromTo(
            ".hero-underline path",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
            1.1,
          )
          .from(".hero-scroll", { opacity: 0, duration: 0.8 }, 1.6)
          .from(".hero-fact", { y: 16, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.9);

        // scroll: the portrait card eases back and the portrait sinks slightly into its panel
        const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-card", { yPercent: -6, scale: 0.94, ease: "none", scrollTrigger: st });
        gsap.fromTo(".hero-cut-inner", { yPercent: 0 }, { yPercent: 6, ease: "none", scrollTrigger: st });

        // stack logos light up in their brand colour, one after another
        const wave = gsap.timeline({ repeat: -1, repeatDelay: 1.6, delay: 2 });
        gsap.utils.toArray<SVGElement>(".hero-logo").forEach((el, i) => {
          wave
            .to(el, { fill: el.dataset.brand, y: -4, duration: 0.3, ease: "power2.out" }, i * 0.12)
            .to(el, { fill: "rgba(13,14,16,0.55)", y: 0, duration: 0.5, ease: "power2.in", clearProps: "fill,transform" }, i * 0.12 + 0.45);
        });
      });

      // portrait hover: 3D tilt, portrait + ring parallax (mouse/trackpad only)
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const card = ref.current!.querySelector<HTMLElement>(".hero-card")!;
        gsap.set(card, { transformPerspective: 1000 });

        const ease = { duration: 0.7, ease: "power3" };
        const tiltX = gsap.quickTo(card, "rotationX", ease);
        const tiltY = gsap.quickTo(card, "rotationY", ease);
        // the portrait only moves vertically: its sleeve is cropped at the photo's right edge
        const cutY = gsap.quickTo(".hero-cut-inner", "y", ease);
        const ringX = gsap.quickTo(".hero-rings", "x", ease);
        const ringY = gsap.quickTo(".hero-rings", "y", ease);

        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5; // -0.5 … 0.5
          const ny = (e.clientY - r.top) / r.height - 0.5;
          tiltY(nx * 10);
          tiltX(-ny * 8);
          cutY(-ny * 12);
          ringX(nx * 24);
          ringY(ny * 24);
        };
        const onEnter = (e: MouseEvent) => {
          onMove(e);
          gsap.to(".hero-cut img", { scale: 1.025, duration: 0.8, ease: "power3" });
        };
        const onLeave = () => {
          tiltX(0);
          tiltY(0);
          cutY(0);
          ringX(0);
          ringY(0);
          gsap.to(".hero-cut img", { scale: 1, duration: 0.8, ease: "power3" });
        };

        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        return () => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        };
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="card relative flex overflow-hidden pt-32 pb-14 md:pt-36 lg:min-h-[100svh] lg:items-center lg:pt-28 lg:pb-12"
    >
      {/* glow */}
      <div
        aria-hidden
        className="hero-orb pointer-events-none absolute -top-40 right-[-20%] h-[640px] w-[640px] rounded-full bg-glow/60 blur-[140px] md:right-[-5%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-size-[80px_80px] mask-[radial-gradient(ellipse_at_top,black,transparent_70%)] opacity-40"
      />

      <div className="container-x relative grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
        <div>
          <p className="hero-fade mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-bg/70 py-1.5 pr-4 pl-1.5 text-sm backdrop-blur">
            <span className="rounded-full bg-fg px-2.5 py-1 text-xs font-medium text-bg">{site.location}</span>
            {hero.eyebrow}
          </p>

          <h1 className="font-display text-[12.5vw] font-medium leading-[0.95] tracking-[-0.04em] sm:text-[9vw] lg:text-[4.6rem] xl:text-[5.9rem]">
            {hero.lines.map((line, i) => (
              <span
                key={line}
                // last line gets extra room below so the underline isn't clipped by the reveal mask
                className={`hero-line block overflow-hidden ${i === hero.lines.length - 1 ? "-mb-[0.12em] pb-[0.2em]" : "pb-[0.08em]"}`}
              >
                <span className={`block ${i > 0 ? "text-muted" : ""}`}>
                  {line}
                  {i === hero.lines.length - 1 && (
                    <>
                      {" "}
                      <span className="relative inline-block text-fg">
                        {hero.accent}
                        <svg
                          aria-hidden
                          viewBox="0 0 200 20"
                          preserveAspectRatio="none"
                          className="hero-underline pointer-events-none absolute -bottom-[0.1em] left-[-2%] h-[0.22em] w-[96%] overflow-visible"
                        >
                          <path
                            d="M3 14 C 45 5, 110 3, 197 9"
                            pathLength={1}
                            fill="none"
                            stroke="var(--glow)"
                            strokeWidth="7"
                            strokeLinecap="round"
                            strokeDasharray="1"
                          />
                        </svg>
                      </span>
                    </>
                  )}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{hero.sub}</p>
          <div className="hero-fade mt-9 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
            </Button>
          </div>

          {/* tech I ship with: greyscale logos that take their brand colour on hover */}
          <div className="hero-fade mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-8">
            <p className="shrink-0 text-xs tracking-[0.18em] text-muted uppercase">Tech I ship with</p>
            <ul className="flex flex-wrap items-center gap-x-[18px] gap-y-3 sm:gap-x-6">
              {stack.map((icon) => (
                <li key={icon.title} className="group/logo">
                  <svg
                    viewBox="0 0 24 24"
                    role="img"
                    aria-label={icon.title}
                    data-brand={icon.color}
                    className="hero-logo h-5 w-5 fill-fg/55 sm:h-6 sm:w-6 transition-[fill,transform] duration-300 group-hover/logo:-translate-y-0.5 group-hover/logo:fill-(--brand)"
                    style={{ "--brand": icon.color } as React.CSSProperties}
                  >
                    <title>{icon.title}</title>
                    <path d={icon.path} />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* portrait card: the cut-out rises above its panel, name and highlights sit below the photo */}
        <div className="hero-card relative mx-auto w-full max-w-[400px] sm:max-w-[420px] lg:mr-0 lg:max-w-[440px] xl:max-w-[480px]">
          <div className="hero-frame relative mt-21 rounded-[2.25rem] bg-bg p-3 shadow-[0_44px_80px_-36px_rgba(13,14,16,0.4)] ring-1 ring-black/[0.07]">
            <div className="relative">
              <div className="relative aspect-[456/392] overflow-hidden rounded-[1.6rem] bg-[linear-gradient(165deg,#e6eef7,var(--glow)_45%,#94b6d9)]">
                <div aria-hidden className="absolute top-[42%] left-[52%] aspect-square w-[124%] -translate-1/2">
                  <div
                    className="hero-rings h-full w-full rounded-full"
                    style={{
                      background:
                        "radial-gradient(closest-side, rgba(255,255,255,0.55) 46%, rgba(255,255,255,0.3) 46.4% 71%, rgba(255,255,255,0.14) 71.4% 99.5%, transparent)",
                    }}
                  />
                </div>
              </div>
              {/* taller than the panel so only the head sticks out; sides and bottom stay clipped */}
              <div className="hero-cut pointer-events-none absolute inset-x-0 -top-[23%] bottom-0 overflow-hidden rounded-b-[1.6rem]">
                <div className="hero-cut-inner absolute inset-0">
                  <Image
                    src={site.cutout}
                    alt={site.fullName}
                    width={1086}
                    height={1448}
                    preload
                    sizes="(min-width: 1280px) 456px, 416px"
                    className="absolute -top-[6%] left-0 h-auto w-full origin-bottom"
                  />
                </div>
              </div>
            </div>

            {/* phones: the badge shares the name's row so the line below gets the full width */}
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 px-2.5 pt-4.5 pb-4">
              <p className="font-display text-[21px] leading-tight font-medium tracking-tight sm:text-2xl">{site.fullName}</p>
              <p className="col-span-2 row-start-2 text-sm text-muted sm:col-span-1">Full-stack developer · {site.location}</p>
              {site.available && (
                <span className="col-start-2 row-start-1 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[13px] font-medium sm:row-span-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Available
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="hero-fact rounded-[1.25rem] bg-surface px-3 py-3 sm:px-3.5">
                <p className="font-display text-[15px] font-semibold sm:text-base">
                  <span className="text-[#e62b1e]">TEDx</span> Co-host
                </p>
                <p className="text-[13px] text-muted">Invertis University</p>
              </div>
              <div className="hero-fact rounded-[1.25rem] bg-surface px-3 py-3 sm:px-3.5">
                <p className="flex items-center gap-1.5 font-display text-[15px] font-semibold sm:text-base">
                  <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] shrink-0" fill={techIcons.flutter.color} aria-hidden>
                    <path d={techIcons.flutter.path} />
                  </svg>
                  Invertis Mess
                </p>
                <p className="text-[13px] text-muted">Live on Google Play</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="hero-scroll pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] text-muted uppercase lg:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="hero-scroll-dot absolute inset-x-0 top-0 h-1/2 bg-fg" />
        </span>
      </div>
    </section>
  );
}
