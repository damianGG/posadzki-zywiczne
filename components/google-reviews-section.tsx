import { ArrowUpRight, ChevronDown, Star } from "lucide-react";
import { GOOGLE_MAPS_PROFILE_URL, googleReviews } from "@/lib/google-reviews";

function ReviewGrid({ reviews }: { reviews: typeof googleReviews }) {
  return <div className="review-grid">
    {reviews.map(review => (
      <figure key={review.id}>
        <span className="flex gap-1" role="img" aria-label={review.rating + " na 5"}>
          {Array.from({ length: review.rating }, (_,i) => <Star key={i} size={16} fill="currentColor" aria-hidden="true" />)}
        </span>
        {review.content ? <blockquote>{review.content}</blockquote> : <p className="my-6 flex-1">Ocena bez komentarza</p>}
        <figcaption>{review.author}{review.excerpt ? " · fragment opinii" : ""}</figcaption>
      </figure>
    ))}
  </div>;
}

export default function GoogleReviewsSection() {
  const featured = googleReviews.filter(r => r.content && !r.excerpt).slice(0,3);
  const remaining = googleReviews.filter(r => !featured.includes(r));
  return (
      <section id="opinie-google" className="home-section site-shell">
        <div className="home-split">
          <div><p className="brand-eyebrow">Opinie z Google</p><h2 className="home-title">Co mówią klienci?</h2></div>
          <a className="text-link" href={GOOGLE_MAPS_PROFILE_URL} target="_blank" rel="noopener noreferrer">Opinie w Google <ArrowUpRight /></a>
        </div>
        <ReviewGrid reviews={featured} />
        {remaining.length > 0 && <details className="review-more">
          <summary className="text-link">Pozostałe opinie ({remaining.length}) <ChevronDown /></summary>
          <ReviewGrid reviews={remaining} />
        </details>}
      </section>
  );
}
