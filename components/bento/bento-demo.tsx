import { BellIcon, CalendarIcon, FileTextIcon, Share2Icon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Calendar } from "./calendar"
import AnimatedBeamMultipleOutputDemo from "./animated-beam-multiple-outputs"
import AnimatedListDemo from "./animated-list-demo"
import { BentoCard, BentoGrid } from "./bento-grid"
import { Marquee } from "./marquee"
import styles from "./bento-demo.module.css"

const files = [
  {
    name: "bitcoin.pdf",
    body: "Bitcoin is a cryptocurrency invented in 2008 by an unknown person or group of people using the name Satoshi Nakamoto.",
  },
  {
    name: "finances.xlsx",
    body: "A spreadsheet or worksheet is a file made of rows and columns that help sort data, arrange data easily, and calculate numerical data.",
  },
  {
    name: "logo.svg",
    body: "Scalable Vector Graphics is an Extensible Markup Language-based vector image format for two-dimensional graphics with support for interactivity and animation.",
  },
  {
    name: "keys.gpg",
    body: "GPG keys are used to encrypt and decrypt email, files, directories, and whole disk partitions and to authenticate messages.",
  },
  {
    name: "seed.txt",
    body: "A seed phrase, seed recovery phrase or backup seed phrase is a list of words which store all the information needed to recover Bitcoin funds on-chain.",
  },
]

const features = [
  {
    Icon: FileTextIcon,
    name: "Save your files",
    description: "We automatically save your files as you type.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: (
      <Marquee
        pauseOnHover
        aria-hidden="true"
        className="absolute inset-x-0 top-10 [mask-image:linear-gradient(to_top,transparent_28%,#000_92%)] [--duration:20s]"
      >
        {files.map((f) => (
          <figure
            key={f.name}
            className={cn(
              "relative w-32 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10",
              "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none motion-reduce:transition-none"
            )}
          >
            <div className="flex flex-row items-center gap-2">
              <div className="flex flex-col">
                <figcaption className="text-sm font-medium text-white">
                  {f.name}
                </figcaption>
              </div>
            </div>
            <blockquote className="mt-2 text-xs text-neutral-300">{f.body}</blockquote>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    Icon: BellIcon,
    name: "Notifications",
    description: "Get notified when something happens.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: (
      <AnimatedListDemo className={cn(styles.preview, "right-0 w-full scale-75 motion-safe:group-hover:scale-90")} />
    ),
  },
  {
    Icon: Share2Icon,
    name: "Integrations",
    description: "Supports 100+ integrations and counting.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: (
      <AnimatedBeamMultipleOutputDemo className={cn(styles.preview, "inset-x-0 w-full motion-safe:group-hover:scale-105")} />
    ),
  },
  {
    Icon: CalendarIcon,
    name: "Calendar",
    description: "Use the calendar to filter your files by date.",
    className: "col-span-3 lg:col-span-1",
    href: "#",
    cta: "Learn more",
    background: (
      <Calendar className={cn(styles.preview, "right-2 origin-top-right scale-75 motion-safe:group-hover:scale-90")} />
    ),
  },
]

export default function BentoDemo() {
  return (
    <section id="bento-demo" aria-label="Feature demos" className="scroll-mt-20 bg-black px-5 py-16 sm:px-8 sm:py-24">
      <BentoGrid className="mx-auto max-w-6xl">
        {features.map((feature) => (
          <BentoCard key={feature.name} {...feature} />
        ))}
      </BentoGrid>
    </section>
  )
}
