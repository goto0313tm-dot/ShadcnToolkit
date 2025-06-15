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

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-xl md:text-2xl font-bold mb-6 text-center">WIGCUTご利用者様の声</h1>
      
      {/* Overall Rating Summary */}
      {overallRatings && (
        <Card className="mb-8 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-200 shadow-xl">
          <CardContent className="pt-6">
            <div className="text-center mb-8">
              <div className="inline-block bg-white rounded-full px-6 py-2 shadow-md mb-4">
                <h2 className="text-3xl font-bold text-gray-800 mb-1">全体評価</h2>
                <p className="text-blue-600 font-semibold">レビュー数: {reviews.length}件</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-6">
              {/* Overall Rating - Enhanced */}
              <div className="lg:col-span-1 text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
                  <div className="text-xl font-bold text-gray-700 mb-3">総合評価</div>
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-5xl font-bold text-blue-600">{overallRatings.overall.toFixed(1)}</span>
                    <StarRating rating={overallRatings.overall} size="lg" />
                    <div className="text-sm text-gray-500 font-medium">5.0点満点</div>
                  </div>
                </div>
              </div>

              {/* Detailed Average Ratings - Enhanced */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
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
                      <div key={index} className="text-center p-3 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors">
                        <div className="whitespace-pre-line text-xs mb-2 text-gray-600 font-medium">{rating.label}</div>
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-lg font-bold text-blue-600">{rating.value.toFixed(1)}</span>
                          <StarRating rating={rating.value} size="sm" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Visual Enhancement */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-white/70 rounded-full px-4 py-2 text-sm font-medium text-gray-600">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                すべてのお客様からの評価を集計
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Individual Reviews */}
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <ReviewItem key={index} {...review} />
        ))}
      </div>
    </div>
  );
}