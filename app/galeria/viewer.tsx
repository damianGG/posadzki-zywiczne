"use client"

import dynamic from "next/dynamic"
import { useCallback, useState, type ComponentProps, type ReactNode } from "react"
const Viewer = dynamic(() => import("./galeria-client"), {ssr: false})

export default function GalleryViewer({images, children}: {
  images: ComponentProps<typeof Viewer>["images"]
  children: ReactNode
}) {
  const [start, setStart] = useState<number | null>(null)
  const close = useCallback(() => setStart(null), [])
  return <>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" onClick={event => {
      if (!(event.target instanceof Element)) return
      const tile = event.target.closest("button[data-photo]")
      if (tile) setStart(Number(tile.getAttribute("data-photo")))
    }}>{children}</div>
    {start !== null && <Viewer images={images} start={start} onClose={close} />}
  </>
}
