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
          .from(
            ".hero-photo",
            { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4 },
            0.2,
          )
          .from(
            ".hero-photo img",
            { scale: 1.2, duration: 1.8, ease: "power3.out" },
            0.2,
          )
          .fromTo(
            ".hero-underline path",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
            1.1,
          )
          .from(".hero-scroll", { opacity: 0, duration: 0.8 }, 1.6)
          // yPercent (not y) so the hover parallax below can own x/y
          .from(".hero-chip", { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.9);

        // scroll: the portrait card eases back and the photo drifts inside its frame
        const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-card", { yPercent: -6, scale: 0.94, ease: "none", scrollTrigger: st });
        gsap.fromTo(".hero-photo-inner", { yPercent: 0 }, { yPercent: 8, ease: "none", scrollTrigger: st });

        // stack logos light up in their brand colour, one after another
        const wave = gsap.timeline({ repeat: -1, repeatDelay: 1.6, delay: 2 });
        gsap.utils.toArray<SVGElement>(".hero-logo").forEach((el, i) => {
          wave
            .to(el, { fill: el.dataset.brand, y: -4, duration: 0.3, ease: "power2.out" }, i * 0.12)
            .to(el, { fill: "rgba(13,14,16,0.55)", y: 0, duration: 0.5, ease: "power2.in", clearProps: "fill,transform" }, i * 0.12 + 0.45);
        });
      });

      // portrait hover: 3D tilt, light glare, photo + chip parallax (mouse/trackpad only)
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const card = ref.current!.querySelector<HTMLElement>(".hero-card")!;
        const glare = card.querySelector<HTMLElement>(".hero-glare")!;
        gsap.set(card, { transformPerspective: 1000 });

        const ease = { duration: 0.7, ease: "power3" };
        const tiltX = gsap.quickTo(card, "rotationX", ease);
        const tiltY = gsap.quickTo(card, "rotationY", ease);
        const imgX = gsap.quickTo(".hero-photo-inner", "x", ease);
        const imgY = gsap.quickTo(".hero-photo-inner", "y", ease);
        const chips = gsap.utils.toArray<HTMLElement>(".hero-chip").map((el, i) => ({
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }),
          depth: i % 2 ? -28 : 36, // chips float off the card in opposite directions
        }));

        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width; // 0 … 1
          const py = (e.clientY - r.top) / r.height;
          const nx = px - 0.5;
          const ny = py - 0.5;
          tiltY(nx * 14);
          tiltX(-ny * 12);
          imgX(-nx * 18);
          imgY(-ny * 18);
          chips.forEach((c) => {
            c.x(nx * c.depth);
            c.y(ny * c.depth);
          });
          glare.style.setProperty("--gx", `${px * 100}%`);
          glare.style.setProperty("--gy", `${py * 100}%`);
        };
        const onEnter = (e: MouseEvent) => {
          onMove(e);
          gsap.to(".hero-photo img", { scale: 1.08, duration: 0.8, ease: "power3" });
          gsap.to(glare, { opacity: 1, duration: 0.4 });
        };
        const onLeave = () => {
          tiltX(0);
          tiltY(0);
          imgX(0);
          imgY(0);
          chips.forEach((c) => {
            c.x(0);
            c.y(0);
          });
          gsap.to(".hero-photo img", { scale: 1, duration: 0.8, ease: "power3" });
          gsap.to(glare, { opacity: 0, duration: 0.5 });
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

        {/* framed portrait: one name plate inside, two proof chips outside */}
        <div className="hero-card relative mx-auto w-full max-w-[400px] sm:max-w-[420px] lg:mr-0 lg:max-w-[440px] xl:max-w-[480px]">
          <div aria-hidden className="absolute -inset-8 rounded-[3rem] bg-glow/50 blur-3xl" />
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-line sm:translate-x-5 sm:translate-y-5" />

          <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface shadow-[0_40px_80px_-32px_rgba(13,14,16,0.45)] ring-1 ring-black/10">
            {/* oversized so the hover/scroll parallax never shows the frame's edge */}
            <div className="hero-photo-inner absolute -inset-[6%]">
              <Image
                src={site.photo}
                alt="Chandan Verma"
                fill
                preload
                sizes="(min-width: 1024px) 520px, 460px"
                className="object-cover object-[50%_18%]"
              />
            </div>
            {/* soft light that follows the cursor across the photo */}
            <div
              aria-hidden
              className="hero-glare pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light"
              style={{
                background:
                  "radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.75), rgba(255,255,255,0) 55%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
              <div className="min-w-0">
                <p className="font-display text-xl leading-tight font-medium sm:text-2xl">{site.fullName}</p>
                <p className="mt-0.5 truncate text-sm text-white/75">
                  Full-stack developer<span className="hidden sm:inline"> · {site.location}</span>
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium ring-1 ring-white/25 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available
              </span>
            </div>
          </div>

          <div className="hero-chip absolute top-8 left-3 rounded-2xl bg-bg/95 px-4 py-3 shadow-[0_18px_40px_-16px_rgba(13,14,16,0.35)] ring-1 ring-black/5 backdrop-blur sm:-left-10">
            <p className="font-display text-lg leading-none font-semibold sm:text-xl">
              <span className="text-[#e62b1e]">TEDx</span> Co-host
            </p>
            <p className="mt-1 text-xs text-muted">Invertis University</p>
          </div>
          <div className="hero-chip absolute top-[60%] right-3 sm:top-[42%] flex items-center gap-3 rounded-2xl bg-bg/95 py-2.5 pr-4 pl-2.5 shadow-[0_18px_40px_-16px_rgba(13,14,16,0.35)] ring-1 ring-black/5 backdrop-blur sm:-right-10">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill={techIcons.flutter.color} aria-hidden>
                <path d={techIcons.flutter.path} />
              </svg>
            </span>
            <div>
              <p className="font-display text-sm leading-tight font-semibold">Invertis Mess</p>
              <p className="text-xs text-muted">Live on Google Play</p>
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
