"use client";
import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "link" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-tg-cyan disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-tg-primary text-white shadow hover:bg-tg-bright hover:shadow-[0_0_15px_rgba(96,165,250,0.5)]": variant === "default",
            "bg-tg-bgsec text-tg-text hover:bg-tg-elevated": variant === "secondary",
            "border border-tg-primary bg-transparent text-tg-primary hover:bg-tg-primary/10": variant === "outline",
            "hover:bg-tg-elevated hover:text-tg-text": variant === "ghost",
            "text-tg-primary underline-offset-4 hover:underline": variant === "link",
            "bg-tg-error text-white hover:bg-tg-error/90": variant === "destructive",
            "h-9 px-4 py-2": size === "default",
            "h-8 rounded-md px-3 text-xs": size === "sm",
            "h-10 rounded-md px-8": size === "lg",
            "h-9 w-9": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
