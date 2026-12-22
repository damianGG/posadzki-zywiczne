import { notFound } from "next/navigation";
import { getCategoryDisplayName } from "@/lib/realizacje-helpers";
import { isPortfolioCategory } from "@/lib/portfolio-categories";
import { absoluteUrl } from "@/lib/site-config";
import PortfolioList from "../../portfolio-list";

type Props = { params: Promise<{category: string}> };
export const dynamic = "force-static";
export const revalidate = false;
export function generateStaticParams() { return []; }

// Filters stay out of the index while they share the main portfolio copy.
export async function generateMetadata({params}: Props) {
  const {category} = await params;
  if (!isPortfolioCategory(category)) notFound();
  return {
    title: getCategoryDisplayName(category) + " – realizacje posadzek",
    robots: {index: false, follow: true},
    alternates: { canonical: absoluteUrl("/realizacje/kategoria/" + category) },
  };
}

export default async function CategoryPage({params}: Props) {
  const {category} = await params;
  if (!isPortfolioCategory(category)) notFound();
  return <PortfolioList selectedCategory={category} />;
}
