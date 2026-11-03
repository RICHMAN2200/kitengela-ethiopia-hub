"use client"

import { useEffect } from "react"

export function ScrollReveal() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return
    }

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    )

    elements.forEach((element) => observer.observe(element))
    document.documentElement.setAttribute("data-motion-ready", "true")

    return () => {
      observer.disconnect()
      document.documentElement.removeAttribute("data-motion-ready")
    }
  }, [])

  return null
}
