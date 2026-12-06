import { type ComponentPropsWithoutRef, type ReactNode } from "react"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

type CapabilityTone = "lavender" | "blue" | "sage" | "rose"

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className: string
  background: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
  tone?: CapabilityTone
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[19rem] grid-cols-3 gap-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  tone,
  style,
  ...props
}: BentoCardProps) => (
  <article
    style={
      tone
        ? {
            backgroundColor: `var(--cap-${tone}-bg)`,
            borderColor: `var(--cap-${tone}-border)`,
            boxShadow: "var(--shadow-card)",
            ...style,
          }
        : style
    }
    className={cn(
      "group relative col-span-3 flex flex-col justify-end overflow-hidden rounded-xl border",
      !tone && "border-[var(--border-subtle)] bg-[var(--bg-surface)]",
      className
    )}
    {...props}
  >
    {background}
    <div className="pointer-events-none relative z-10 p-4">
      <div className="flex flex-col gap-1 motion-safe:transition-transform motion-safe:duration-300 lg:group-hover:-translate-y-8 lg:group-focus-within:-translate-y-8">
        <Icon
          aria-hidden="true"
          style={tone ? { color: `var(--cap-${tone}-accent)` } : undefined}
          className="size-7 origin-left text-[var(--text-muted)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-75"
        />
        <h3 className="font-hero text-lg font-medium text-[var(--text-primary)]">
          {name}
        </h3>
        <p className="max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
      </div>

      <a
        href={href}
        style={tone ? { color: `var(--cap-${tone}-accent)` } : undefined}
        className="pointer-events-auto mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:underline focus-visible:outline-[var(--text-primary)] motion-safe:transition-[opacity,translate] motion-safe:duration-300 lg:absolute lg:bottom-4 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
      >
        {cta}
        <ArrowRightIcon aria-hidden="true" className="size-4 rtl:rotate-180" />
      </a>
    </div>
  </article>
)

export { BentoCard, BentoGrid }
