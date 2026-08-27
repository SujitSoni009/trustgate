"use client";
import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-tg-cyan focus:ring-offset-2",
        {
          "border-transparent bg-tg-primary text-white shadow hover:bg-tg-bright": variant === "default",
          "border-transparent bg-tg-bgsec text-tg-text hover:bg-tg-elevated": variant === "secondary",
          "border-transparent bg-tg-error text-white hover:bg-tg-error/80": variant === "destructive",
          "border-transparent bg-tg-success/20 text-tg-success hover:bg-tg-success/30": variant === "success",
          "border-transparent bg-tg-warning/20 text-tg-warning hover:bg-tg-warning/30": variant === "warning",
          "text-tg-text border-tg-border": variant === "outline",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
