import type { Metadata } from "next"
import { absoluteUrl } from "@/lib/site-config"
import { notFound, permanentRedirect } from "next/navigation"
import BlogArticleDynamic from "@/components/blog-article-dynamic"
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/blog"

interface BlogPostPageProps {
    params: Promise<{
        slug: string
    }>
}

// Render on the first request. Content changes are invalidated by the publisher.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params
    const post = getBlogPostBySlug(slug)

    if (!post) {
        return {
            title: "Artykuł nie znaleziony",
        }
    }

    return {
        title: post.seo.metaTitle,
        description: post.seo.metaDescription,
        keywords: post.seo.keywords.join(", "),
        authors: [{ name: post.author.name }],
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: "article",
            publishedTime: post.publishedAt,
            authors: [post.author.name],
            url: absoluteUrl(`/blog/${post.id}`),
            images: [
                {
                    url: post.image.url,
                    width: 1200,
                    height: 630,
                    alt: post.image.alt,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.excerpt,
            images: [post.image.url],
        },
        alternates: {
            canonical: absoluteUrl(`/blog/${post.id}`),
        },
    }
}

export const revalidate = false;
export const dynamic = "force-static";
export const dynamicParams = true;

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params
    const post = getBlogPostBySlug(slug)

    if (!post) {
        notFound()
    }

    if (slug !== post.id) permanentRedirect(`/blog/${post.id}`)

    const allPosts = getAllBlogPosts()

    return (
        <main className="guide-page">
            <BlogArticleDynamic post={post} allPosts={allPosts} />
        </main>
    )
}
