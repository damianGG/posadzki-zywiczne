"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"

export default function BlogSearch({term, tags}: {term: string; tags: string[]}) {
  const router = useRouter()
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  function stop() { if (timer.current) clearTimeout(timer.current) }
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  return (
    <form action="/blog/szukaj" method="get" role="search" onSubmit={stop}>
      {tags.map(tag => <input key={tag} type="hidden" name="tag" value={tag} />)}
      <Input type="search" name="q" defaultValue={term} className="pl-10"
        aria-label="Szukaj artykułów" placeholder="Szukaj artykułów..."
        onChange={event => {
          stop()
          const value = event.currentTarget.value.trim()
          const params = new URLSearchParams()
          if (value) params.set("q", value)
          for (const tag of tags) params.append("tag", tag)
          timer.current = setTimeout(() => {
            router.replace(params.size ? "/blog/szukaj?" + params : "/blog", {scroll: false})
          }, 450)
        }} />
    </form>
  )
}
