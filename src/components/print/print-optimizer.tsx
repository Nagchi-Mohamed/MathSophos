"use client"

import { useEffect } from "react"

export function PrintOptimizer() {
  useEffect(() => {
    const openDetails = () => {
      const details = document.querySelectorAll("details")
      details.forEach((detail) => {
        detail.open = true
        detail.dispatchEvent(new Event("toggle"))
      })
    }

    const signalReady = () => {
      if (!document.getElementById("print-ready")) {
        const readyDiv = document.createElement("div")
        readyDiv.id = "print-ready"
        document.body.appendChild(readyDiv)
      }
    }

    const prepareContent = async () => {
      openDetails()

      // Wait for fonts (KaTeX webfonts) so math glyphs and table widths are exact before printing
      const fontsReady = (document as Document & { fonts?: { ready?: Promise<unknown> } }).fonts?.ready
      if (fontsReady) {
        await Promise.race([fontsReady, new Promise((r) => setTimeout(r, 3500))]).catch(() => {})
      }

      // Legacy MathJax support if present
      if ((window as any).MathJax && (window as any).MathJax.typesetPromise) {
        try {
          await (window as any).MathJax.typesetPromise()
        } catch (e) {
          console.error("MathJax typesetting failed:", e)
        }
      }

      // Wait for all images/SVG embeds
      const images = Array.from(document.images)
      await Promise.all(
        images.map((img) => {
          if (img.complete) return Promise.resolve()
          return new Promise((resolve) => {
            img.onload = resolve
            img.onerror = resolve
          })
        }),
      )

      // Allow one brief layout settle tick for VariationTable ResizeObserver scaling
      setTimeout(signalReady, 220)
    }

    if (document.readyState === "complete") {
      prepareContent()
    } else {
      window.addEventListener("load", prepareContent, { once: true })
      return () => window.removeEventListener("load", prepareContent)
    }
  }, [])

  return null
}
