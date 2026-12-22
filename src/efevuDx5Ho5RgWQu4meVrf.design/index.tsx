import React, { useEffect, useState } from 'react'

import Landing from '../gtayJdLrpj4oKv7zUFy6av.screen'
import UpdateInstructions from '../oset4X5vUfMcZXiBRF4RQ8.screen'

const LANDING = 'gtayJdLrpj4oKv7zUFy6av'
const UPDATE = 'oset4X5vUfMcZXiBRF4RQ8'

const ZOOM_FILE = 'https://cdn.magicpatterns.com/uploads/uvbHuRdzkeEvkc5DJK4bYX/Zoom.png'

/** Saves a file to the user's device; falls back to a plain link if fetching is blocked. */
let lastDownload = 0
function downloadFile(url: string, name: string) {
  // Guard against duplicate triggers (e.g. remounts or double-invoked effects).
  if (Date.now() - lastDownload < 10000) return
  lastDownload = Date.now()
  const save = (href: string) => {
    const a = document.createElement('a')
    a.href = href
    a.download = name
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  fetch(url)
    .then((r) => r.blob())
    .then((b) => {
      const href = URL.createObjectURL(b)
      save(href)
      setTimeout(() => URL.revokeObjectURL(href), 1000)
    })
    .catch(() => save(url))
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export default function Prototype({ start }: { start?: string }) {
  const [step, setStep] = useState(() => start ?? LANDING)

  // The workspace launch "loads", then moves on to the update instructions.
  useEffect(() => {
    if (step !== LANDING) return
    let next: ReturnType<typeof setTimeout>
    const t = setTimeout(() => {
      downloadFile(ZOOM_FILE, 'Zoom.png')
      next = setTimeout(() => setStep(UPDATE), 1500)
    }, 5000)
    return () => {
      clearTimeout(t)
      clearTimeout(next)
    }
  }, [step])

  if (step === UPDATE) return <UpdateInstructions onBack={() => setStep(LANDING)} />
  return <Landing state="loading" onJoinApp={() => setStep(UPDATE)} onDownload={() => setStep(UPDATE)} />
}
