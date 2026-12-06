'use client';

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { BrainCircuitIcon, MonitorSmartphoneIcon, PanelsTopLeftIcon, Share2Icon } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

import { cn } from "@/lib/utils"
import WebsitePreview from "./website-preview"
import AnimatedBeamMultipleOutputDemo from "./animated-beam-multiple-outputs"
import AnimatedListDemo from "./animated-list-demo"
import { BentoCard, BentoGrid } from "./bento-grid"
import { Marquee } from "./marquee"
import styles from "./bento-demo.module.css"

const businessPreviews = [
  {
    name: "Operations",
    screen: (
      <>
        <p>Jobs this week</p>
        <strong className="text-lg font-medium text-white">24</strong>
        <div className="flex h-8 items-end gap-1 border-b border-white/10">
          {[3, 5, 4, 7, 5].map((jobs, day) => (
            <span key={day} className="flex-1 rounded-t-sm bg-horizon-blue/65" style={{ height: 4 * jobs }} />
          ))}
        </div>
      </>
    ),
  },
  {
    name: "Orders",
    screen: (
      <dl className="divide-y divide-white/10">
        <div className="flex items-center justify-between py-2">
          <dt>#104</dt><dd className="rounded bg-horizon-amber/15 px-1 text-horizon-amber">Packing</dd>
        </div>
        <div className="flex items-center justify-between py-2">
          <dt>#103</dt><dd className="rounded bg-horizon-blue/15 px-1 text-horizon-blue">Sent</dd>
        </div>
      </dl>
    ),
  },
  {
    name: "Quote builder",
    screen: (
      <>
        <p>Hours</p>
        <div className="mt-1 flex justify-between rounded border border-white/10 px-2 py-1">
          <span>&minus;</span><span className="text-white">3</span><span>+</span>
        </div>
        <p className="mt-2 flex justify-between"><span>Total</span><strong className="text-horizon-amber">$150</strong></p>
      </>
    ),
  },
  {
    name: "Workflow",
    screen: (
      <ol className="space-y-1.5">
        {["Draft quote", "Get approval", "Book visit"].map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span className={cn("size-2 rounded-full border", [
              "border-horizon-blue bg-horizon-blue",
              "border-horizon-amber",
              "border-white/30",
            ][index])} />
            {step}
          </li>
        ))}
      </ol>
    ),
  },
]

const features = [
  {
    Icon: PanelsTopLeftIcon,
    name: "Engineering",
    description: "Custom software built around the way your business works.",
    href: "#",
    cta: "Learn more",
    tone: "lavender" as const,
    className: "col-span-3 lg:col-span-1",
    background: (
      <Marquee
        pauseOnHover
        aria-hidden="true"
        className="absolute inset-x-0 top-10 [mask-image:linear-gradient(to_top,transparent_28%,#000_92%)] [--duration:20s]"
      >
        {businessPreviews.map(({ name, screen }) => (
          <figure
            key={name}
            className={cn(
              "relative w-32 shrink-0 overflow-hidden rounded-xl border border-[var(--cap-lavender-border)] bg-[var(--cap-lavender-surface)] p-4 hover:bg-white/10",
              "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none motion-reduce:transition-none"
            )}
          >
            <figcaption className="text-sm font-medium text-[var(--text-primary)]">{name}</figcaption>
            <div className="mt-2 text-xs text-[var(--text-secondary)]">{screen}</div>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    Icon: BrainCircuitIcon,
    name: "Intelligence",
    description: "AI that simplifies work and makes everyday decisions smarter.",
    href: "#",
    cta: "Learn more",
    tone: "blue" as const,
    className: "col-span-3 lg:col-span-2",
    background: (
      <AnimatedListDemo className={cn(styles.preview, "right-0 w-full scale-75 motion-safe:group-hover:scale-90")} />
    ),
  },
  {
    Icon: Share2Icon,
    name: "Platforms",
    description: "Connect your people, processes and business in one place.",
    href: "#",
    cta: "Learn more",
    tone: "sage" as const,
    className: "col-span-3 lg:col-span-2",
    background: (
      <AnimatedBeamMultipleOutputDemo className={cn(styles.preview, "inset-x-0 w-full motion-safe:group-hover:scale-105")} />
    ),
  },
  {
    Icon: MonitorSmartphoneIcon,
    name: "Experiences",
    description: "Beautiful digital experiences that connect people with your brand.",
    tone: "rose" as const,
    className: "col-span-3 lg:col-span-1",
    href: "#",
    cta: "Learn more",
    background: (
      <WebsitePreview className={cn(styles.preview, "inset-x-0 origin-top scale-75 motion-safe:group-hover:scale-90")} />
    ),
  },
]

export default function BentoDemo() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const media = gsap.matchMedia()
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const philosophyWave = document.querySelector("[data-philosophy-wave]")
        const philosophyStatement = document.querySelector("[data-philosophy-statement]")

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            end: "top 28%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        })

        if (philosophyStatement) {
          tl.to(
            philosophyStatement,
            { scale: 0.96, autoAlpha: 0.08, duration: 0.5, ease: "power2.inOut" },
            0
          )
        }

        if (philosophyWave) {
          tl.to(
            philosophyWave,
            { scale: 1.12, autoAlpha: 0.14, duration: 0.55, ease: "power2.out" },
            0
          )
        }

        tl.fromTo(
          "[data-bento-atmosphere]",
          { autoAlpha: 0, scale: 0.94 },
          { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power2.out" },
          0
        )

        tl.fromTo(
          "[data-bento-heading]",
          { y: 24, autoAlpha: 0.2 },
          { y: 0, autoAlpha: 1, duration: 0.55, ease: "power2.out" },
          0.05
        )

        tl.fromTo(
          "[data-bento-card]",
          { y: 28, scale: 0.98, autoAlpha: 0.25 },
          { y: 0, scale: 1, autoAlpha: 1, stagger: 0.06, duration: 0.6, ease: "power2.out" },
          0.08
        )
      }, section)

      media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ["[data-bento-heading]", "[data-bento-card]"],
          { y: 18, autoAlpha: 0.35 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              end: "top 45%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        )
      }, section)

      return () => media.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="bento-demo"
      aria-labelledby="bento-heading"
      style={{ background: "var(--bento-fade)" }}
      className="relative z-[2] md:-mt-[32svh] overflow-x-clip scroll-mt-20 py-[clamp(4rem,7vw,7rem)]"
    >
      <div
        aria-hidden="true"
        data-bento-atmosphere
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[min(90vw,960px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.14)_0%,rgba(6,182,212,0.06)_45%,transparent_75%)] blur-3xl"
      />
      <div className="landing-container relative z-10 grid items-start gap-10 xl:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] xl:gap-14">
        <div data-bento-heading>
          <h2 id="bento-heading" className="landing-heading text-[var(--text-primary)]">
            How can <span className="xl:block">we help?</span>
          </h2>
          <p className="mt-4 max-w-[36ch] font-hero text-[0.95rem] leading-relaxed text-pretty text-[var(--text-secondary)]">
            From AI workflows to custom software, we build around the way your team works.
          </p>
        </div>

        <BentoGrid>
          {features.map((feature, idx) => (
            <BentoCard
              key={feature.name}
              data-bento-card={idx}
              {...feature}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  )
}
