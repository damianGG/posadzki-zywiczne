type Entry = {slug:string; date:string; category:string; details:{surface:string}; images:{main:string}}

// A single, unambiguous area only. Never infer measurements from copy or filenames.
export function measuredArea(raw:string) {
  const match = /^(\d+(?:[.,]\d{1,2})?)\s*(?:m²|m2)?$/i.exec(raw.trim())
  if (!match) return null
  const area = Number(match[1].replace(",", "."))
  return area > 0 && Number.isSafeInteger(Math.round(area * 100)) ? area : null
}

export function portfolioStats(projects:Entry[], category?:string) {
  const seen = new Set<string>()
  const rows: {area:number; date:number}[] = []
  for (const p of projects) {
    if ((category && p.category !== category) || !p.slug || !p.images.main || seen.has(p.slug)) continue
    seen.add(p.slug)
    const area = measuredArea(p.details.surface)
    const date = Date.parse(p.date)
    if (area !== null && Number.isFinite(date)) rows.push({area,date})
  }
  if (rows.length < 5) return null
  const areas = rows.map(r=>r.area).sort((a,b)=>a-b)
  const dates = rows.map(r=>r.date)
  const n = areas.length
  return {
    count:n, total:seen.size, sum:Math.round(areas.reduce((s,x)=>s+x,0)*100)/100,
    min:areas[0], max:areas[n-1],
    median:(areas[Math.floor((n-1)/2)]+areas[Math.floor(n/2)])/2,
    first:Math.min(...dates), last:Math.max(...dates)
  }
}
