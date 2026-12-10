import fs from "fs"
import path from "path"
import { blogFileIds, canonicalBlogId, repairBlogLinks } from "./blog-urls"

export interface BlogPost {
  id: string
  slug?: string
  title: string
  excerpt: string
  content: string
  author: {
    name: string
    avatar: string
    bio: string
  }
  publishedAt: string
  updatedAt: string
  category: string
  tags: string[]
  readTime: string
  image: {
    url: string
    alt: string
    caption: string
  }
  cover?: string
  gallery?: string[]
  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string[]
    canonicalUrl: string
  }
  featured: boolean
  status: "published" | "draft"
}

/** Only fields displayed by the blog index; never hydrate full article HTML. */
export type BlogPostSummary = Pick<
  BlogPost,
  "id" | "title" | "excerpt" | "category" | "tags" | "publishedAt" | "readTime" | "image"
> & { author: Pick<BlogPost["author"], "name"> }

const dataBlogDirectory = path.join(process.cwd(), "data/blog")
const contentPostsDirectory = path.join(process.cwd(), "content/posts")

export function getAllBlogPosts(): BlogPost[] {
  try {
    const allPostsData: BlogPost[] = []
    
    // Read from data/blog directory
    if (fs.existsSync(dataBlogDirectory)) {
      const dataFileNames = fs.readdirSync(dataBlogDirectory)
      const dataPosts = dataFileNames
        .filter((fileName) => fileName.endsWith(".json"))
        .map((fileName) => {
          const id = fileName.replace(/\.json$/, "")
          const fullPath = path.join(dataBlogDirectory, fileName)
          const fileContents = fs.readFileSync(fullPath, "utf8")
          const postData = JSON.parse(fileContents) as BlogPost

          return {
            ...postData,
            id: canonicalBlogId(id),
            content: repairBlogLinks(postData.content, canonicalBlogId(id)),
          }
        })
      allPostsData.push(...dataPosts)
    }
    
    // Read from content/posts directory
    if (fs.existsSync(contentPostsDirectory)) {
      const contentFileNames = fs.readdirSync(contentPostsDirectory)
      const contentPosts = contentFileNames
        .filter((fileName) => fileName.endsWith(".json"))
        .map((fileName) => {
          const id = fileName.replace(/\.json$/, "")
          const fullPath = path.join(contentPostsDirectory, fileName)
          const fileContents = fs.readFileSync(fullPath, "utf8")
          const postData = JSON.parse(fileContents) as BlogPost

          return {
            ...postData,
            id: canonicalBlogId(id),
            content: repairBlogLinks(postData.content, canonicalBlogId(id)),
          }
        })
      allPostsData.push(...contentPosts)
    }
    
    const published = allPostsData.filter((post) => post.status === "published")
    return [...new Map(published.slice().reverse().map(post => [post.id, post])).values()]
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  } catch (error) {
    console.error("Error reading blog posts:", error)
    return []
  }
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  try {
    // Never use a path separator or traversal segment as a file name.
    // Next normally decodes params; accept the encoded historical aliases too.
    let requested = slug
    try { requested = decodeURIComponent(slug) } catch { return null }
    if (!requested || requested === "." || requested === ".." || /[/\\\\\u0000]/.test(requested)) return null

    const ids = blogFileIds(requested)
    let fullPath = [dataBlogDirectory, contentPostsDirectory]
      .flatMap(directory => ids.map(id => path.join(directory, `${id}.json`)))
      .find(candidate => fs.existsSync(candidate))

    if (!fullPath && fs.existsSync(contentPostsDirectory)) {
      // Preserve the established date-prefixed legacy fallback, restricted to published filenames.
      const contentFiles = fs.readdirSync(contentPostsDirectory).sort()
      const matchingFile = contentFiles.find(file =>
        /^\d{4}-\d{2}-\d{2}-/.test(file) && ids.some(id => file.endsWith(`-${id}.json`))
      )
      if (matchingFile) fullPath = path.join(contentPostsDirectory, matchingFile)
    }

    if (!fullPath) return null

    const fileContents = fs.readFileSync(fullPath, "utf8")
    const postData = JSON.parse(fileContents) as BlogPost

    if (postData.status !== "published") {
      return null
    }

    return {
      ...postData,
      id: canonicalBlogId(path.basename(fullPath, ".json")),
      content: repairBlogLinks(postData.content, canonicalBlogId(path.basename(fullPath, ".json"))),
    }
  } catch (error) {
    console.error(`Error reading blog post ${slug}:`, error)
    return null
  }
}

export function getFeaturedBlogPosts(limit = 3): BlogPost[] {
  const allPosts = getAllBlogPosts()
  return allPosts.filter((post) => post.featured).slice(0, limit)
}

export function getLatestBlogPosts(limit = 3): BlogPost[] {
  const allPosts = getAllBlogPosts()
  return allPosts.slice(0, limit)
}

export function getBlogPostsByTag(tag: string): BlogPost[] {
  const allPosts = getAllBlogPosts()
  return allPosts.filter((post) => post.tags.includes(tag))
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  const allPosts = getAllBlogPosts()
  return allPosts.filter((post) => post.category === category)
}

export function getAllCategories(): string[] {
  const allPosts = getAllBlogPosts()
  const categories = allPosts.map((post) => post.category)
  return Array.from(new Set(categories))
}

export function getAllTags(): string[] {
  const allPosts = getAllBlogPosts()
  const tags = allPosts.flatMap((post) => post.tags)
  return Array.from(new Set(tags))
}

export function getBlogPostsByCategories(): Record<string, BlogPost[]> {
  const allPosts = getAllBlogPosts()
  const categories = getAllCategories()

  return categories.reduce(
    (acc, category) => {
      acc[category] = allPosts.filter((post) => post.category === category)
      return acc
    },
    {} as Record<string, BlogPost[]>,
  )
}
