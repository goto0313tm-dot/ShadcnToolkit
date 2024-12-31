import { useQuery } from "@tanstack/react-query";
import { ReviewList } from "@/components/ReviewList";
import { Loader2 } from "lucide-react";

export function ReviewPage() {
  const { data: reviews, isLoading, error } = useQuery({
    queryKey: ["/api/reviews"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">
          エラーが発生しました: {error.message}
        </div>
      </div>
    );
  }

  return <ReviewList reviews={reviews} />;
}
