import BlogIndex from "@/components/blog-index"
import { absoluteUrl } from "@/lib/site-config"

export const metadata = {
    title: "Blog o Posadzkach Żywicznych - Wszystkie Artykuły | Posadzki Żywiczne",
    description: "Przeglądaj wszystkie artykuły o posadzkach żywicznych. Porady ekspertów, przewodniki, porównania i praktyczne rozwiązania.",
    alternates: { canonical: absoluteUrl("/blog") },
}

export default function BlogPage() {
  return <BlogIndex />
}
