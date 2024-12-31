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
  const [answer, setAnswer] = useState("");
  const { toast } = useToast();

  const recoveryMutation = useMutation({
    mutationFn: async (answer: string) => {
      const response = await fetch("/api/admin/recover", {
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
      toast({
        title: "認証成功",
        description: "パスワードが再設定されました",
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
          onClick={() => recoveryMutation.mutate(answer)}
          disabled={!answer || recoveryMutation.isPending}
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
