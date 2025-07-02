import { ReviewItem } from "./ReviewItem";
import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "@/components/ui/star-rating";

interface Review {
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

interface ReviewListProps {
  reviews: Review[];
}

export function ReviewList({ reviews }: ReviewListProps) {
  // Calculate overall averages
  const calculateOverallRatings = () => {
    if (reviews.length === 0) return null;

    const totals = {
      overall: 0,
      estimateResponse: 0,
      communication: 0,
      smooth: 0,
      price: 0,
      quality: 0,
      packaging: 0,
      repeat: 0,
    };

    reviews.forEach(review => {
      totals.overall += review.ratings.overall;
      totals.estimateResponse += review.ratings.estimateResponse;
      totals.communication += review.ratings.communication;
      totals.smooth += review.ratings.smooth;
      totals.price += review.ratings.price;
      totals.quality += review.ratings.quality;
      totals.packaging += review.ratings.packaging;
      totals.repeat += review.ratings.repeat;
    });

    const count = reviews.length;
    return {
      overall: totals.overall / count,
      estimateResponse: totals.estimateResponse / count,
      communication: totals.communication / count,
      smooth: totals.smooth / count,
      price: totals.price / count,
      quality: totals.quality / count,
      packaging: totals.packaging / count,
      repeat: totals.repeat / count,
    };
  };

  const overallRatings = calculateOverallRatings();

  // Generate dynamic structured data for the page
  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "WIGCUT",
    "url": "https://wigcut-reviews.replit.app/",
    "description": "WIGCUTのカスタマーレビューと評価サイト",
    "aggregateRating": overallRatings ? {
      "@type": "AggregateRating",
      "ratingValue": overallRatings.overall.toFixed(1),
      "reviewCount": reviews.length,
      "bestRating": "5",
      "worstRating": "1"
    } : null
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-6">
      {/* Structured Data */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
      />
      
      <header className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">WIGCUTご利用者様の声</h1>
        <div className="text-lg text-gray-600 max-w-2xl mx-auto space-y-2">
          <p>WIGCUTをご利用いただいたお客様からの口コミレビューです。</p>
          <p>見積もり対応、品質、価格、サービスなど項目別の詳細評価を掲載しています。</p>
        </div>
      </header>
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="パンくずリスト" className="mb-6">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li>
            <a 
              href="https://www.wigcut.com/" 
              className="text-gray-600 hover:text-gray-800 hover:underline transition-colors"
            >
              ホーム
            </a>
          </li>
          <li className="text-gray-400">›</li>
          <li className="text-gray-800 font-medium">口コミ</li>
        </ol>
      </nav>

      {/* Overall Rating Summary */}
      {overallRatings && (
        <section itemScope itemType="https://schema.org/AggregateRating" className="mb-8">
          <Card className="bg-gray-50 border border-gray-200 shadow-lg">
            <CardContent className="pt-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">全体評価</h2>
                <div className="inline-block bg-gray-600 text-white px-6 py-2 rounded-full shadow-md">
                  <span className="text-lg font-bold">
                    レビュー数: <span itemProp="reviewCount">{reviews.length}</span>件
                  </span>
                </div>
                <meta itemProp="bestRating" content="5" />
                <meta itemProp="worstRating" content="1" />
                <meta itemProp="ratingValue" content={overallRatings.overall.toFixed(1)} />
              </div>
            
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Overall Rating */}
                <div className="md:col-span-4 text-center">
                  <div className="bg-white rounded-xl p-6 shadow-md border">
                    <div className="text-lg font-bold text-gray-700 mb-3">総合</div>
                    <div className="flex flex-col items-center gap-3">
                      <span className="text-4xl font-bold text-gray-700">{overallRatings.overall.toFixed(1)}</span>
                      <StarRating rating={overallRatings.overall} size="lg" />
                      <div className="text-sm text-gray-500">5.0点満点</div>
                    </div>
                  </div>
                </div>

                {/* Detailed Average Ratings */}
                <div className="md:col-span-8">
                  <div className="bg-white rounded-xl p-6 shadow-md border">
                    <div className="text-lg font-bold text-gray-700 mb-4 text-center">項目別評価</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {[
                        { label: "見積もりの\n返信速度", value: overallRatings.estimateResponse },
                        { label: "やり取りの\n丁寧さ", value: overallRatings.communication },
                        { label: "やり取りの\nスムーズさ", value: overallRatings.smooth },
                        { label: "価格", value: overallRatings.price },
                        { label: "品質", value: overallRatings.quality },
                        { label: "梱包", value: overallRatings.packaging },
                        { label: "リピート\n可能性", value: overallRatings.repeat },
                      ].map((rating, index) => (
                        <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="whitespace-pre-line text-xs mb-2 text-gray-600 font-medium">{rating.label}</div>
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-lg font-bold text-gray-700">{rating.value.toFixed(1)}</span>
                            <StarRating rating={rating.value} size="sm" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Individual Reviews */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">お客様のレビュー一覧</h2>
        {reviews.map((review, index) => (
          <ReviewItem key={index} {...review} />
        ))}
      </section>
    </main>
  );
}