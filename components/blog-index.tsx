import { notFound } from "next/navigation"
import AllBlogPosts from "@/components/all-blog-posts"
import { getAllBlogPosts, type BlogPostSummary } from "@/lib/blog"
import { POSTS_PER_PAGE } from "@/lib/blog-pagination"

export default function BlogIndex({page = 1, search, tags}: {page?: number; search?: string; tags?: string[]}) {
  const posts: BlogPostSummary[] = getAllBlogPosts().map(post => ({
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    publishedAt: post.publishedAt,
    readTime: post.readTime,
    image: post.image,
    author: { name: post.author.name },
  }))
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))

  if (!Number.isSafeInteger(page) || page < 1 || page > totalPages) notFound()

  return (
    <main className="guide-page">
      <AllBlogPosts posts={posts} initialPage={page} search={search} tags={tags} />
    </main>
  )
}
