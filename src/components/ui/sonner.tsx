"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()
  
  const toasterTheme: ToasterProps["theme"] = theme === "light" ? "light" : theme === "dark" ? "dark" : "system"
  
  const customStyle: React.CSSProperties = {
    "--normal-bg": "var(--popover)",
    "--normal-text": "var(--popover-foreground)",
    "--normal-border": "var(--border)",
  }

  return (
    <Sonner
      theme={toasterTheme}
      className="toaster group"
      style={customStyle}
      {...props}
    />
  )
}

export { Toaster }
