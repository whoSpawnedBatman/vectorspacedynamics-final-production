"use client"

import { useState } from "react"
import { DayPicker } from "react-day-picker"
import "react-day-picker/style.css"
import { cn } from "@/lib/utils"
import styles from "./bento-demo.module.css"

const initialDate = new Date(2022, 4, 11)

export function Calendar({ className }: { className?: string }) {
  const [selected, setSelected] = useState<Date | undefined>(initialDate)

  return (
    <DayPicker
      className={cn(className, styles.calendar)}
      mode="single"
      defaultMonth={initialDate}
      selected={selected}
      onSelect={setSelected}
      showOutsideDays
    />
  )
}
