import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { Home } from "lucide-react";
import { AdminRecoveryForm } from "@/components/AdminRecoveryForm";

export function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const { toast } = useToast();

  const loginMutation = useMutation({
    mutationFn: async (password: string) => {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return response.json();
    },
    onSuccess: () => {
      setIsAuthenticated(true);
      toast({
        title: "ログイン成功",
        description: "管理者画面にアクセスできます",
      });
    },
    onError: (error) => {
      toast({
        title: "エラー",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "アップロード成功",
        description: "レビューデータが更新されました",
      });
    },
    onError: (error) => {
      toast({
        title: "エラー",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  return (
    <div className="min-h-screen p-4 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              レビューページへ戻る
            </Button>
          </Link>
        </div>
        <Card>
          <CardContent className="pt-6">
            <h1 className="text-2xl font-bold mb-4">レビューデータ管理</h1>
            {!isAuthenticated ? (
              showRecovery ? (
                <AdminRecoveryForm
                  onSuccess={() => {
                    setIsAuthenticated(true);
                    setShowRecovery(false);
                  }}
                  onCancel={() => setShowRecovery(false)}
                />
              ) : (
                <div className="space-y-4">
                  <Input
                    type="password"
                    placeholder="パスワード"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button 
                    className="w-full"
                    onClick={() => loginMutation.mutate(password)}
                    disabled={loginMutation.isPending}
                  >
                    ログイン
                  </Button>
                  <Button
                    variant="link"
                    className="w-full"
                    onClick={() => setShowRecovery(true)}
                  >
                    パスワードを忘れた場合
                  </Button>
                </div>
              )
            ) : (
              <>
                <Input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      uploadMutation.mutate(file);
                    }
                  }}
                />
                <p className="mt-2 text-sm text-gray-600">
                  Excelファイル (.xlsx, .xls) をアップロードしてください
                </p>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}