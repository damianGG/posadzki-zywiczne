import { NextRequest, NextResponse } from "next/server";
import { getAllRealizacje } from "@/lib/realizacje";
import { getProjectTypeFromCategory } from "@/lib/realizacje-category-mapping";

// Query parameters select a subset of the shared published portfolio.
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const type = params.get("projectType");
  const limit = Number(params.get("limit"));
  const projects = (await getAllRealizacje()).map(p => ({
    slug: p.slug, title: p.title, h1: p.h1, description: p.description,
    project_type: p.projectType ?? getProjectTypeFromCategory(p.category),
    created_at: p.date, location: p.location, tags: p.tags, keywords: p.keywords,
    surface_area: p.details.surface, technology: p.details.system,
    color: p.details.color, duration: p.details.duration, features: p.features,
    images: p.images, content: p.content, faq: p.faq,
    meta_description: p.metaDescription, technology_links: p.technologyLinks,
  })).filter(p => !type || p.project_type === type);
  const realizacje = Number.isSafeInteger(limit) && limit > 0 ? projects.slice(0, limit) : projects;
  return NextResponse.json({success: true, count: projects.length, realizacje});
}
