import BlogIndex from "@/components/blog-index"
export const metadata = {title: "Wyszukaj poradnik", robots: {index: false, follow: true}}
type Props = {searchParams: Promise<{q?: string; tag?: string | string[]; page?: string}>}
export default async function SearchPage({searchParams}: Props) {
  const {q, tag, page} = await searchParams
  return <BlogIndex page={Number(page ?? 1)} search={typeof q === "string" ? q : ""}
    tags={Array.isArray(tag) ? tag : tag ? [tag] : []} />
}
