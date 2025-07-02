import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "@/components/ui/star-rating";

interface RatingItem {
  label: string;
  value: number;
}

interface ReviewItemProps {
  ratings: {
    overall: number;
    estimateResponse: number;
    communication: number;
    smooth: number;
    price: number;
    quality: number;
    packaging: number;
    repeat: number;
  };
  comment: string;
}

export function ReviewItem({ ratings, comment }: ReviewItemProps) {
  const detailRatings: RatingItem[] = [
    { label: "見積もりの\n返信速度", value: ratings.estimateResponse },
    { label: "やり取りの\n丁寧さ", value: ratings.communication },
    { label: "やり取りの\nスムーズさ", value: ratings.smooth },
    { label: "価格", value: ratings.price },
    { label: "品質", value: ratings.quality },
    { label: "梱包", value: ratings.packaging },
    { label: "リピート\n可能性", value: ratings.repeat },
  ];

  // Generate structured data for each review
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Review",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": ratings.overall,
      "bestRating": "5",
      "worstRating": "1"
    },
    "reviewBody": comment,
    "itemReviewed": {
      "@type": "Organization",
      "name": "WIGCUT"
    }
  };

  return (
    <article className="w-full mb-4" itemScope itemType="https://schema.org/Review">
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Card className="w-full">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Overall Rating */}
            <div className="md:col-span-4 pr-4">
              <div className="text-lg font-bold mb-2">総合評価</div>
              <div className="flex items-center gap-2" itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
                <span className="text-xl font-bold" itemProp="ratingValue">{ratings.overall.toFixed(1)}</span>
                <StarRating rating={ratings.overall} size="lg" />
                <meta itemProp="bestRating" content="5" />
                <meta itemProp="worstRating" content="1" />
              </div>
            </div>

          {/* Detailed Ratings */}
          <div className="md:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {detailRatings.map((rating, index) => (
                <div key={index} className="text-sm">
                  <div className="whitespace-pre-line text-xs mb-1">{rating.label}</div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold">{rating.value.toFixed(1)}</span>
                    <StarRating rating={rating.value} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comment */}
        {comment && (
          <div className="mt-4 text-sm text-gray-600" itemProp="reviewBody">
            {comment}
          </div>
        )}
      </CardContent>
    </Card>
    </article>
  );
}