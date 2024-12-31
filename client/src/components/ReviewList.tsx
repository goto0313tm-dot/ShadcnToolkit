import { ReviewItem } from "./ReviewItem";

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
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-xl md:text-2xl font-bold mb-6 text-center">WIGCUTご利用者様の声</h1>
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <ReviewItem key={index} {...review} />
        ))}
      </div>
    </div>
  );
}