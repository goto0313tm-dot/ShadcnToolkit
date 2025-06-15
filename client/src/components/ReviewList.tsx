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
        <div className="mb-12 relative">
          {/* Background decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-100 via-blue-50 to-indigo-100 rounded-3xl opacity-60"></div>
          <div className="absolute top-4 left-8 w-20 h-20 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-30 blur-xl"></div>
          <div className="absolute bottom-4 right-8 w-16 h-16 bg-gradient-to-br from-indigo-200 to-pink-200 rounded-full opacity-30 blur-xl"></div>
          
          <Card className="relative bg-white/80 backdrop-blur-sm border-0 shadow-2xl rounded-3xl overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500"></div>
            
            <CardContent className="pt-8 pb-8">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-8 py-4 shadow-lg mb-4">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <h2 className="text-3xl font-bold">全体評価</h2>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
                <p className="text-slate-600 font-medium text-lg">レビュー数: <span className="text-blue-600 font-bold">{reviews.length}件</span></p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
                {/* Overall Rating - Ultra Enhanced */}
                <div className="lg:col-span-2 text-center">
                  <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl p-8 shadow-xl border border-blue-200/50 hover:shadow-2xl transition-all duration-300">
                    <div className="absolute -top-3 -left-3 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full shadow-lg"></div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full shadow-lg"></div>
                    
                    <div className="text-2xl font-bold text-slate-700 mb-4 tracking-wide">総合評価</div>
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-lg opacity-20 scale-110"></div>
                        <span className="relative text-6xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                          {overallRatings.overall.toFixed(1)}
                        </span>
                      </div>
                      <div className="transform hover:scale-110 transition-transform duration-200">
                        <StarRating rating={overallRatings.overall} size="lg" />
                      </div>
                      <div className="text-sm text-slate-500 font-semibold bg-white/60 px-3 py-1 rounded-full">5.0点満点</div>
                    </div>
                  </div>
                </div>

                {/* Detailed Average Ratings - Ultra Enhanced */}
                <div className="lg:col-span-3">
                  <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 shadow-xl border border-slate-200/50">
                    <div className="text-2xl font-bold text-slate-700 mb-6 text-center tracking-wide">項目別評価</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {[
                        { label: "見積もりの\n返信速度", value: overallRatings.estimateResponse, color: "from-emerald-500 to-teal-600" },
                        { label: "やり取りの\n丁寧さ", value: overallRatings.communication, color: "from-blue-500 to-cyan-600" },
                        { label: "やり取りの\nスムーズさ", value: overallRatings.smooth, color: "from-purple-500 to-violet-600" },
                        { label: "価格", value: overallRatings.price, color: "from-orange-500 to-red-500" },
                        { label: "品質", value: overallRatings.quality, color: "from-rose-500 to-pink-600" },
                        { label: "梱包", value: overallRatings.packaging, color: "from-indigo-500 to-blue-600" },
                        { label: "リピート\n可能性", value: overallRatings.repeat, color: "from-green-500 to-emerald-600" },
                      ].map((rating, index) => (
                        <div key={index} className="group text-center p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-slate-100">
                          <div className="whitespace-pre-line text-xs mb-3 text-slate-600 font-semibold leading-tight">{rating.label}</div>
                          <div className="flex flex-col items-center gap-2">
                            <span className={`text-xl font-bold bg-gradient-to-r ${rating.color} bg-clip-text text-transparent`}>
                              {rating.value.toFixed(1)}
                            </span>
                            <div className="transform group-hover:scale-110 transition-transform duration-200">
                              <StarRating rating={rating.value} size="sm" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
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