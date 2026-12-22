import { getAllRealizacje } from "@/lib/realizacje"
import { projectsForGuide } from "@/lib/portfolio-guides"
import { garageTerms, CALCULATOR_PRICE_TERMS } from "@/lib/calculator-terms"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { BlogPost } from "@/lib/blog"
import RelatedContent from "@/components/related-content"
import RelatedRealizations from "@/components/related-realizations"
import { stoneCities } from "@/lib/stone-cities"
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site-config"

interface BlogArticleDynamicProps {
  post: BlogPost
  allPosts: BlogPost[]
}

export default async function BlogArticleDynamic({ post, allPosts }: BlogArticleDynamicProps) {
  const [beforeRelated, afterRelated] = post.content.split("<!-- related-content -->")
  const esdGuide = post.portfolio?.categories.length === 1 && post.portfolio.categories[0] === "esd"
  const projects = post.portfolio ? projectsForGuide(post.portfolio, await getAllRealizacje()) : undefined
  const localCity = stoneCities.find(city => post.id === "posadzki-zywiczne-" + city.slug)
  const canonicalUrl = `${SITE_URL}/blog/${post.id}`
  const imageUrl = post.image.url.startsWith("http") ? post.image.url : absoluteUrl(post.image.url)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: imageUrl,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/posadzkizywiczne.com_logo.png"),
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="max-w-4xl mx-auto px-4 py-8">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary">Strona główna</Link>
            </li>
            <li className="before:content-['/'] before:mx-2">
              <Link href="/blog" className="hover:text-primary">Blog</Link>
            </li>
            <li className="before:content-['/'] before:mx-2 text-foreground">{post.title}</li>
          </ol>
        </nav>

        <Button variant="ghost" asChild className="mb-8 pl-0">
          <Link href="/blog" className="flex items-center">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Powrót do bloga
          </Link>
        </Button>

        <header className="mb-8">
          <div className="mb-4"><Badge>{post.category}</Badge></div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
          <p className="text-xl text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>
          {/\d[\s\u00a0]*(?:zł|PLN)/i.test(post.content) && !/\bnetto\b/i.test(post.content) && (
            <aside className="mb-6 rounded-xl border p-4 text-sm">
              <strong>Jak czytać ceny w poradniku?</strong>{" "}
              { /\bbrutto\b/i.test(post.content)
                ? "Kwoty oznaczone jako brutto zawierają VAT."
                : "Przy kwotach bez oznaczenia netto lub brutto sposób rozliczenia VAT wymaga potwierdzenia." }{" "}
              {/gara[żz]/i.test(post.title) ? garageTerms : "W kalkulatorze stosujemy następujące zasady. " + CALCULATOR_PRICE_TERMS.vat_note}{" "}
              <Link className="underline" href="/kalkulator">Oblicz koszt posadzki</Link>
            </aside>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-t border-b">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Avatar className="h-8 w-8 mr-2">
                  <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                  <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{post.author.name}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("pl-PL")}</time>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <Button variant="ghost" size="sm" className="flex items-center">
              <Share2 className="w-4 h-4 mr-2" />
              Udostępnij
            </Button>
          </div>
        </header>

        <div className="mb-12">
          <Image
            src={post.image.url || "/placeholder.svg"}
            alt={post.image.alt}
            width={1200}
            height={600}
            className="w-full h-auto rounded-lg"
            priority
          />
          <figcaption className="text-sm text-muted-foreground mt-2 text-center">{post.image.caption}</figcaption>
        </div>

        <div
          className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-a:text-primary prose-blockquote:text-muted-foreground prose-code:text-foreground prose-pre:bg-muted overflow-x-auto md:overflow-visible [&_table]:min-w-[640px] md:[&_table]:min-w-0"
          dangerouslySetInnerHTML={{ __html: beforeRelated }}
        />

        <RelatedContent post={post} allPosts={allPosts} />
        {afterRelated !== undefined && (
          <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground" dangerouslySetInnerHTML={{ __html: afterRelated }} />
        )}

        {projects ? <RelatedRealizations projects={projects} title={post.portfolio?.city ? "Realizacje – " + post.portfolio.city : "Realizacje z tej kategorii"} /> : localCity && <RelatedRealizations city={localCity.name} title={"Realizacje — " + localCity.name} />}
        <footer className="mt-12 pt-8 border-t">
          <Card>
            <CardHeader>
              <CardTitle>{esdGuide ? "Planujesz wykonanie lub renowację posadzki ESD?" : "Potrzebujesz profesjonalnej posadzki żywicznej?"}</CardTitle>
              <CardDescription>
                {esdGuide ? (
                  <>Podaj miejscowość, metraż strefy i możliwy czas wyłączenia hali. Sprawdź <Link className="underline" href="/posadzki-elektrostatyczne">zakres prac i odbioru posadzki ESD</Link>.</>
                ) : "Skontaktuj się z naszymi ekspertami i otrzymaj bezpłatną wycenę dla swojego projektu."}
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild>
                {esdGuide ? <Link href="/zamow?miejsce=firma&wyglad=esd">Zapytaj o wycenę ESD</Link> : <Link href="/kontakt">Skontaktuj się z nami</Link>}
              </Button>
            </CardFooter>
          </Card>
        </footer>
      </article>
    </>
  )
}
