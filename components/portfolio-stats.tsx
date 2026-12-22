import { portfolioStats } from "@/lib/portfolio-stats"
import type { Realizacja } from "@/types/realizacje"

const number = new Intl.NumberFormat("pl-PL", {maximumFractionDigits:3})
const month = new Intl.DateTimeFormat("pl-PL", {month:"long",year:"numeric",timeZone:"Europe/Warsaw"})

export default function PortfolioStats({projects, garages=false}:{projects:Realizacja[]; garages?:boolean}) {
  const s = portfolioStats(projects, garages ? "garaze" : undefined)
  if (!s) return null
  const approved = portfolioStats(projects.filter(p => p.slug.startsWith("crm-")), garages ? "garaze" : undefined)
  const period = [...new Set([month.format(s.first),month.format(s.last)])].join(" – ")
  return <section id="metraze" aria-labelledby="metraze-title" className="my-9 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-zinc-950 sm:p-8">
    <h2 id="metraze-title" className="text-xl font-semibold tracking-tight sm:text-2xl">
      {garages ? "Jak duże garaże wykańczaliśmy?" : "Metraże posadzek w naszym portfolio"}
    </h2>
    <p className="mt-2 text-sm text-zinc-600">Okres publikacji wpisów · {period}</p>
    <dl className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
      {[
        ["Wpisy z metrażem", s.count+" z "+s.total],
        ["Łączna powierzchnia", number.format(s.sum)+" m²"],
        ["Mediana", number.format(s.median)+" m²"],
        ["Min. – maks.", number.format(s.min)+"–"+number.format(s.max)+" m²"],
      ].map(([label,value])=><div key={label}>
        <dt className="text-sm text-zinc-600">{label}</dt>
        <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-2xl">{value}</dd>
      </div>)}
    </dl>
    {approved && <p className="mt-5 text-sm leading-relaxed">
      W tej grupie wpisy zatwierdzone w CRM obejmują {number.format(approved.sum)} m²
      {" "}({approved.count} z {approved.total} wpisów z podanym metrażem, okres publikacji {month.format(approved.first)} – {month.format(approved.last)}).
    </p>}
    <details className="mt-5 border-t border-zinc-200 pt-4 text-sm">
      <summary className="cursor-pointer font-medium">Jak liczymy metraż?</summary>
      <p className="mt-3 max-w-3xl leading-relaxed">Bierzemy pod uwagę opublikowane wpisy ze zdjęciem{garages ? " w kategorii garaży" : " ze wszystkich kategorii"}. Każdy adres liczymy raz. Do obliczeń włączamy tylko wpisy z datą i jedną dodatnią powierzchnią. Mediana to środkowa wartość po uporządkowaniu metraży, a przy parzystej liczbie wpisów średnia dwóch środkowych wartości. Zestawienie obejmuje wybrane realizacje z portfolio. Daty dotyczą publikacji, więc nie pokazują sezonowości prac.</p>
    </details>
  </section>
}
