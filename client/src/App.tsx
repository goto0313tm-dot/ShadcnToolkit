import { Switch, Route } from "wouter";
import { ReviewPage } from "./pages/ReviewPage";
import { AdminPage } from "./pages/AdminPage";
import { CasePage } from "./pages/CasePage";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

function App() {
  return (
    <Switch>
      <Route path="/" component={ReviewPage} />
      <Route path="/cases" component={CasePage} />
      <Route path="/admin" component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            ページが見つかりませんでした
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
