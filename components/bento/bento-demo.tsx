import { BrainCircuitIcon, MonitorSmartphoneIcon, PanelsTopLeftIcon, Share2Icon } from "lucide-react"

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
              "relative w-32 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-neutral-900 p-4 hover:bg-neutral-800",
              "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none motion-reduce:transition-none"
            )}
          >
            <figcaption className="text-sm font-medium text-white">{name}</figcaption>
            <div className="mt-2 text-xs text-neutral-300">{screen}</div>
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
    className: "col-span-3 lg:col-span-2",
    background: (
      <AnimatedBeamMultipleOutputDemo className={cn(styles.preview, "inset-x-0 w-full motion-safe:group-hover:scale-105")} />
    ),
  },
  {
    Icon: MonitorSmartphoneIcon,
    name: "Experiences",
    description: "Beautiful digital experiences that connect people with your brand.",
    className: "col-span-3 lg:col-span-1",
    href: "#",
    cta: "Learn more",
    background: (
      <WebsitePreview className={cn(styles.preview, "inset-x-0 origin-top scale-75 motion-safe:group-hover:scale-90")} />
    ),
  },
]

export default function BentoDemo() {
  return (
    <section id="bento-demo" aria-labelledby="bento-heading" className="scroll-mt-20 py-[clamp(4rem,7vw,7rem)]">
      <div className="landing-container grid items-start gap-10 xl:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] xl:gap-14">
        <div>
          <h2 id="bento-heading" className="landing-heading">
            How can <span className="xl:block">we help?</span>
          </h2>
          <p className="mt-4 max-w-[36ch] font-hero text-[0.95rem] leading-relaxed text-pretty text-white/70">
            From AI workflows to custom software, we build around the way your team works.
          </p>
        </div>

        <BentoGrid>
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>
      </div>
    </section>
  )
}
