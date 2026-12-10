import { getAllRealizacje, getRealizacjaBySlug, getCategoryDisplayName } from '@/lib/realizacje';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_URL, absoluteUrl } from '@/lib/site-config';
import { isProjectInCity, localServicePages } from '@/lib/local-service-pages';
import { articlesForCategory, cityArticleForLocation, serviceForCategory } from '@/lib/realization-seo';
import { getBlogPostBySlug } from '@/lib/blog';
import { Badge } from '@/components/ui/badge';
import { Contact1 } from '@/blocks/contact/contact1';
import { CTA2 } from '@/blocks/cta/cta2';
import RealizationTechnology from "@/components/realization-technology";
import { ImageGallery } from '@/components/ui/image-gallery';

// Revalidate every 60 seconds to show new realizacje
export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const realizacje = await getAllRealizacje();
  return realizacje.map((realizacja) => ({
    slug: realizacja.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const realizacja = await getRealizacjaBySlug(slug);

  if (!realizacja) {
    return {
      title: 'Realizacja nie znaleziona',
    };
  }

  return {
    title: realizacja.title,
    description: realizacja.description,
    keywords: realizacja.keywords.join(', '),
    openGraph: {
      title: realizacja.title,
      description: realizacja.description,
      url: `${SITE_URL}/realizacje/${slug}`,
      images: [
        {
          url: absoluteUrl(realizacja.images.main),
          alt: realizacja.images.mainAlt || realizacja.title,
        },
      ],
      type: 'article',
      publishedTime: realizacja.date,
    },
    twitter: { card: 'summary_large_image', title: realizacja.title, description: realizacja.description, images: [absoluteUrl(realizacja.images.main)] },
    alternates: {
      canonical: `${SITE_URL}/realizacje/${slug}`,
    },
  };
}

export default async function RealizacjaDetailPage({ params }: Props) {
  const { slug } = await params;
  const realizacja = await getRealizacjaBySlug(slug);

  if (!realizacja) {
    notFound();
  }

  const localService = Object.values(localServicePages).find(page => isProjectInCity(realizacja.location, page.city));

  const service = serviceForCategory[realizacja.category];
  const cityArticle = cityArticleForLocation(realizacja.location);
  const relatedArticles = [...new Set([...(cityArticle ? [cityArticle] : []), ...articlesForCategory(realizacja.category)])].map(getBlogPostBySlug).filter(article => article !== null).slice(0, 3);
  // Get related projects from the same category
  const allRealizacje = await getAllRealizacje();
  const relatedProjects = allRealizacje
    .filter(r => r.category === realizacja.category && r.slug !== realizacja.slug)
    .slice(0, 3);

  // Structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: realizacja.title,
    description: realizacja.description,
    image: absoluteUrl(realizacja.images.main),
    datePublished: realizacja.date,
    dateModified: realizacja.updatedAt || realizacja.date,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/realizacje/${slug}` },
    author: {
      '@type': 'Organization',
      name: 'Posadzki Żywiczne',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Posadzki Żywiczne',
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="w-full">
        {/* Breadcrumbs */}
        <div className="w-full bg-gray-50 py-4">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-blue-600">
                Strona główna
              </Link>
              <span>/</span>
              <Link href="/realizacje" className="hover:text-blue-600">
                Realizacje
              </Link>
              <span>/</span>
              <span className="text-gray-900">{realizacja.title}</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="w-full py-12 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Badge className="mb-4">
                {getCategoryDisplayName(realizacja.category)}
              </Badge>
              
              <h1 className="text-3xl lg:text-5xl font-bold tracking-tight mb-6">
                {realizacja.h1 || realizacja.title}
              </h1>

              <div className="flex flex-wrap gap-6 text-gray-600 mb-8">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{realizacja.location}</span>
                  {localService && (
                    <Link href={`/posadzki-zywiczne/${localService.slug}`} className="font-medium text-primary underline underline-offset-4">
                      Posadzki żywiczne {localService.cityLocative} – oferta
                    </Link>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Opublikowano: {new Date(realizacja.date).toLocaleDateString('pl-PL', { year: 'numeric', month: 'long' })}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {realizacja.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Intro Section - SEO optimized */}
              {realizacja.content?.intro ? (
                <div className="text-xl text-gray-700 leading-relaxed mb-6">
                  {realizacja.content.intro}
                </div>
              ) : (
                <p className="text-xl text-gray-700 leading-relaxed">
                  {realizacja.description}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Main Image with Gallery */}
        <section className="w-full py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <ImageGallery 
                images={realizacja.images.gallery}
                mainImage={realizacja.images.main}
                mainAlt={realizacja.images.mainAlt}
                title={realizacja.title}
              />
            </div>
          </div>
        </section>

        {/* Details Grid */}
        <section className="w-full py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Szczegóły projektu</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Powierzchnia</h3>
                  <p className="text-2xl font-bold">{realizacja.details.surface}</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">System</h3>
                  <p className="text-2xl font-bold">{realizacja.details.system}</p>
                </div>
                
                {realizacja.details.color && (
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Kolor</h3>
                    <p className="text-2xl font-bold">{realizacja.details.color}</p>
                  </div>
                )}
                
                {realizacja.details.duration && (
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Czas realizacji</h3>
                    <p className="text-2xl font-bold">{realizacja.details.duration}</p>
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">Zastosowane rozwiązania</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {realizacja.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SEO Content Sections */}
              
              {/* When to Use */}
              {realizacja.content?.whenToUse && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Kiedy to rozwiązanie ma sens</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.whenToUse}
                  </div>
                </div>
              )}

              {/* Advantages */}
              {realizacja.content?.advantages && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Zalety rozwiązania</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.advantages}
                  </div>
                </div>
              )}

              {/* Disadvantages */}
              {realizacja.content?.disadvantages && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Wady i ograniczenia</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.disadvantages}
                  </div>
                </div>
              )}

              {/* Execution */}
              {realizacja.content?.execution && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Wykonanie krok po kroku</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.execution}
                  </div>
                </div>
              )}

              {realizacja.content?.result && (
                <div className="mb-12"><h2 className="text-2xl font-bold mb-4">Efekt wykonanych prac</h2><p className="whitespace-pre-line text-gray-700">{realizacja.content.result}</p></div>
              )}
              {/* Durability */}
              {realizacja.content?.durability && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Trwałość i odporność</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.durability}
                  </div>
                </div>
              )}

              {/* Pricing */}
              {realizacja.content?.pricing && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Cena – widełki i czynniki wpływające</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.pricing}
                  </div>
                </div>
              )}

              {/* Common Mistakes */}
              {realizacja.content?.commonMistakes && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Najczęstsze błędy i czego unikać</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.commonMistakes}
                  </div>
                </div>
              )}

              {/* FAQ Section - Enhanced */}
              {realizacja.faq && realizacja.faq.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold mb-6">Najczęściej zadawane pytania (FAQ)</h2>
                  <div className="space-y-6">
                    {realizacja.faq.map((item, index) => (
                      <div key={index} className="bg-gray-50 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          {item.question}
                        </h3>
                        <p className="text-gray-700 whitespace-pre-line">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* For Who */}
              {realizacja.content?.forWho && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Dla kogo to rozwiązanie</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.forWho}
                  </div>
                </div>
              )}

              {/* Local Service */}
              {realizacja.content?.localService && (
                <div className="mb-12 prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold mb-4">Lokalizacja usług</h2>
                  <div className="text-gray-700 whitespace-pre-line">
                    {realizacja.content.localService}
                  </div>
                </div>
              )}

              {/* Client Testimonial */}
              {realizacja.clientTestimonial && (
                <div className="bg-blue-50 p-8 rounded-lg border-l-4 border-blue-600 mb-12">
                  <h2 className="text-2xl font-bold mb-4">Opinia klienta</h2>
                  <p className="text-lg text-gray-700 italic mb-4">
                    &ldquo;{realizacja.clientTestimonial.content}&rdquo;
                  </p>
                  <p className="text-gray-600 font-semibold">
                    — {realizacja.clientTestimonial.author}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <RealizationTechnology realization={realizacja} />
        <section className="mx-auto max-w-6xl px-4 py-10" aria-label="Powiązana oferta i poradniki">
          <h2 className="text-2xl font-bold">Zobacz ofertę i poradniki</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={service.href} className="rounded-lg border p-4 font-medium hover:border-primary">{service.label}</Link>
            {realizacja.category === "garaze" && <Link href="/kalkulator?typ=garaz" className="rounded-lg border p-4 font-medium">Oblicz koszt garażu</Link>}
            {relatedArticles.map(article => <Link key={article.id} href={"/blog/"+article.id} className="rounded-lg border p-4 font-medium hover:border-primary">{article.title}</Link>)}
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="w-full py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">Podobne realizacje</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {relatedProjects.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/realizacje/${related.slug}`}
                      className="group block"
                    >
                      <article className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={related.images.main}
                            alt={related.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            quality={85}
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {related.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {related.location}
                          </p>
                        </div>
                      </article>
                    </Link>
                  ))}
                </div>

                <div className="text-center mt-8">
                  <Link
                    href="/realizacje"
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    Zobacz wszystkie realizacje
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <CTA2 />
        
        {/* Contact */}
        <Contact1 />
      </div>
    </>
  );
}
