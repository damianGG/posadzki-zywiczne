import BlogIndex from "@/components/blog-index"
import { absoluteUrl } from "@/lib/site-config"
import { notFound } from "next/navigation"

type Props = {params: Promise<{number: string}>}
export const dynamic = "force-static"
export const revalidate = false
export function generateStaticParams() { return [] }
export async function generateMetadata({params}: Props) {
  const {number} = await params
  return {title: "Poradniki o posadzkach żywicznych – strona " + number,
    alternates: {canonical: absoluteUrl("/blog?page=" + number)}}
}
export default async function BlogPage({params}: Props) {
  const {number} = await params
  if (!/^[1-9]\d*$/.test(number) || Number(number) < 2) notFound()
  return <BlogIndex page={Number(number)} />
}
