"use client"

import { createRef, useRef, useState } from "react"
import { Boxes, ContactRound, Receipt, ShoppingBag, UsersRound } from "lucide-react"

import { cn } from "@/lib/utils"
import { AnimatedBeam } from "./animated-beam"

const departments = [
  { label: "Sales", Icon: ShoppingBag },
  { label: "Finance", Icon: Receipt },
  { label: "Inventory", Icon: Boxes },
  { label: "Customers", Icon: ContactRound },
  { label: "Team", Icon: UsersRound },
]

export default function AnimatedBeamMultipleOutputDemo({ className }: { className?: string }) {
  const container = useRef<HTMLDivElement>(null)
  const platform = useRef<HTMLDivElement>(null)
  const [nodes] = useState(() => departments.map(() => createRef<HTMLDivElement>()))

  return (
    <div ref={container} aria-hidden="true" className={cn("px-3 pt-5 sm:px-6", className)}>
      <div className="mx-auto grid max-w-sm grid-cols-[1fr_auto_1fr] items-center gap-2">
        {[0, 1].map(side => (
          <div key={side} className={cn("row-start-1 flex flex-col gap-3", side === 0 ? "col-start-1 items-start" : "col-start-3 items-end")}>
            {departments.map(({ label, Icon }, index) => (index < 2) === (side === 0) && (
              <div key={label} ref={nodes[index]} className="relative z-10 inline-flex items-center gap-1.5 rounded-lg border border-[var(--cap-sage-border)] bg-[var(--cap-sage-surface)] px-2 py-1.5 text-xs text-[var(--text-primary)] backdrop-blur-xs">
                <Icon size={14} strokeWidth={1.6} className={side === 0 ? "text-horizon-amber" : "text-horizon-blue"} />
                {label}
              </div>
            ))}
          </div>
        ))}
        <div ref={platform} className="relative z-10 col-start-2 row-start-1 grid size-12 place-items-center rounded-full border border-[var(--cap-sage-border)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--text-primary)]">
          VSD
        </div>
      </div>
      {departments.map(({ label }, index) => (
        <AnimatedBeam key={label} containerRef={container} fromRef={nodes[index]} toRef={platform}
          reverse={index >= 2} duration={3} delay={index * 0.25} pathWidth={1.5}
          gradientStartColor="var(--color-horizon-blue)" gradientStopColor="var(--color-horizon-amber)" />
      ))}
    </div>
  )
}
