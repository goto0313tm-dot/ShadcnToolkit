import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";

interface AdminRecoveryFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function AdminRecoveryForm({ onSuccess, onCancel }: AdminRecoveryFormProps) {
  const [step, setStep] = useState<"question" | "reset">("question");
  const [answer, setAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { toast } = useToast();

  const verifyAnswerMutation = useMutation({
    mutationFn: async (answer: string) => {
      const response = await fetch("/api/admin/verify-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answer })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return response.json();
    },
    onSuccess: () => {
      setStep("reset");
      toast({
        title: "回答が正しいです",
        description: "新しいパスワードを設定してください",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "エラー",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async (data: { newPassword: string }) => {
      const response = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "パスワードの再設定が完了しました",
        description: "新しいパスワードでログインしてください",
      });
      onSuccess();
    },
    onError: (error: Error) => {
      toast({
        title: "エラー",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const getSecurityQuestionMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/admin/security-question");

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "秘密の質問",
        description: data.question,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "エラー",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  if (step === "reset") {
    return (
      <div className="space-y-4">
        <div className="text-sm text-gray-600">
          新しいパスワードを入力してください
        </div>
        <Input
          type="password"
          placeholder="新しいパスワード"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <Input
          type="password"
          placeholder="新しいパスワード（確認）"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <div className="flex gap-2">
          <Button
            className="flex-1"
            onClick={() => {
              if (newPassword !== confirmPassword) {
                toast({
                  title: "エラー",
                  description: "パスワードが一致しません",
                  variant: "destructive",
                });
                return;
              }
              resetPasswordMutation.mutate({ newPassword });
            }}
            disabled={!newPassword || !confirmPassword || resetPasswordMutation.isPending}
          >
            パスワードを再設定
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={onCancel}
          >
            キャンセル
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600">
        秘密の質問に回答してパスワードを再設定します。
      </div>
      <Button
        variant="outline"
        className="w-full"
        onClick={() => getSecurityQuestionMutation.mutate()}
      >
        秘密の質問を表示
      </Button>
      <Input
        type="text"
        placeholder="回答を入力"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      <div className="flex gap-2">
        <Button
          className="flex-1"
          onClick={() => verifyAnswerMutation.mutate(answer)}
          disabled={!answer || verifyAnswerMutation.isPending}
        >
          回答を確認
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={onCancel}
        >
          キャンセル
        </Button>
      </div>
    </div>
  );
}