"use client"

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react"
import { motion, useInView, useReducedMotion, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion()
  const animations: MotionProps = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1, originY: 0 },
    exit: { scale: 0, opacity: 0 },
    transition: { type: "spring", stiffness: 350, damping: 40 },
  }

  return (
    <motion.div {...(prefersReducedMotion ? {} : animations)} layout={!prefersReducedMotion} className="mx-auto w-full">
      {children}
    </motion.div>
  )
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode
  delay?: number
}

export const AnimatedList = React.memo(
  ({ children, className, delay = 1000, ...props }: AnimatedListProps) => {
    const listRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(listRef, { once: true })
    const prefersReducedMotion = useReducedMotion()
    const [index, setIndex] = useState(0)
    const childrenArray = useMemo(
      () => React.Children.toArray(children),
      [children]
    )

    useEffect(() => {
      if (!isInView || prefersReducedMotion || index >= childrenArray.length - 1) return
      const timeout = setTimeout(() => setIndex(index + 1), delay)
      return () => clearTimeout(timeout)
    }, [isInView, prefersReducedMotion, index, delay, childrenArray.length])

    const itemsToShow = useMemo(() => {
      return childrenArray.slice(0, prefersReducedMotion ? undefined : index + 1).reverse()
    }, [index, prefersReducedMotion, childrenArray])

    return (
      <div
        className={cn("flex flex-col items-center gap-4", className)}
        {...props}
        ref={listRef}
      >
        {itemsToShow.map((item) => (
          <AnimatedListItem key={(item as React.ReactElement).key}>
            {item}
          </AnimatedListItem>
        ))}
      </div>
    )
  }
)

AnimatedList.displayName = "AnimatedList"
