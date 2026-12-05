import { cn } from "@/lib/utils"

function StudioPage({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={cn("overflow-hidden border border-white/15 bg-neutral-900", mobile
      ? "absolute right-0 top-10 w-[30%] rounded-xl p-1"
      : "mr-[15%] rounded-lg p-1.5")}>
      <div className="flex items-center justify-between border-b border-white/10 px-1 py-1 text-[9px] font-medium">
        <span>Studio</span>
        <span className="text-neutral-400">{mobile ? "☰" : "Work · About"}</span>
      </div>
      <div className={cn("grid gap-2 py-2", mobile ? "grid-cols-1" : "grid-cols-2 items-center")}>
        <div className="px-1">
          <p className="font-serif text-sm leading-tight text-neutral-100">Spaces for living.</p>
          <span className="mt-2 inline-block text-[9px] text-horizon-amber">Explore homes</span>
        </div>
        <div className={cn("rounded bg-[url(/assets/zuriel.webp)] bg-cover bg-right", mobile ? "h-10" : "h-20")} />
      </div>
    </div>
  )
}

export default function WebsitePreview({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="relative mx-auto mt-5 w-[94%] max-w-xs">
        <StudioPage />
        <StudioPage mobile />
      </div>
    </div>
  )
}
