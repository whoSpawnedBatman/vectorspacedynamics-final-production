"use client"

import { BookOpen, Focus, Inbox, MessageSquareText } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatedList } from "./animated-list"

const stages = [
  { name: "Inquiry received", detail: "Can I reschedule my visit?", Icon: Inbox, accent: "bg-horizon-blue/15 text-horizon-blue" },
  { name: "Request understood", detail: "Request to change a booking", Icon: Focus, accent: "bg-horizon-amber/15 text-horizon-amber" },
  { name: "Booking details found", detail: "Booking and available times found", Icon: BookOpen, accent: "bg-horizon-blue/15 text-horizon-blue" },
  { name: "Response prepared", detail: "Would Tuesday at 2 pm work?", Icon: MessageSquareText, accent: "bg-horizon-amber/15 text-horizon-amber" },
]

export default function AnimatedListDemo({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex w-full flex-col overflow-hidden px-3", className)}>
      <AnimatedList>
        {stages.map(({ name, detail, Icon, accent }) => (
          <figure
            key={name}
            className="relative mx-auto flex min-h-fit w-full max-w-[400px] items-center gap-3 overflow-hidden rounded-2xl border border-[var(--cap-blue-border)] bg-[var(--cap-blue-surface)] p-3 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-[103%]"
          >
            <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-2xl", accent)}>
              <Icon size={19} strokeWidth={1.6} />
            </span>
            <figcaption className="min-w-0">
              <span className="block text-sm font-medium text-[var(--text-primary)] sm:text-lg">{name}</span>
              <span className="block text-sm font-normal text-[var(--text-secondary)]">{detail}</span>
            </figcaption>
          </figure>
        ))}
      </AnimatedList>
    </div>
  )
}
