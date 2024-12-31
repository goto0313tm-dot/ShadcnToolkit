import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import * as XLSX from "xlsx";
import { db } from "@db";
import { adminSettings, reviews } from "@db/schema";
import { eq, desc } from "drizzle-orm";

const upload = multer({ storage: multer.memoryStorage() });

export function registerRoutes(app: Express): Server {
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    const correctPassword = process.env.ADMIN_PASSWORD || "admin123";

    if (password === correctPassword) {
      res.json({ success: true });
    } else {
      res.status(401).send("パスワードが正しくありません");
    }
  });

  app.get("/api/admin/security-question", async (_req, res) => {
    try {
      const [settings] = await db
        .select({
          question: adminSettings.security_question,
        })
        .from(adminSettings)
        .limit(1);

      if (!settings) {
        return res.status(404).send("セキュリティ設定が見つかりません");
      }

      res.json({ question: settings.question });
    } catch (error) {
      console.error("Error fetching security question:", error);
      res.status(500).send("セキュリティ質問の取得中にエラーが発生しました");
    }
  });

  app.post("/api/admin/verify-answer", async (req, res) => {
    try {
      const { answer } = req.body;
      const [settings] = await db
        .select()
        .from(adminSettings)
        .limit(1);

      if (!settings) {
        return res.status(404).send("セキュリティ設定が見つかりません");
      }

      if (answer.toLowerCase() !== settings.security_answer.toLowerCase()) {
        return res.status(401).send("回答が正しくありません");
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Error in answer verification:", error);
      res.status(500).send("回答の確認中にエラーが発生しました");
    }
  });

  app.post("/api/admin/reset-password", async (req, res) => {
    try {
      const { newPassword } = req.body;

      if (!newPassword || newPassword.length < 6) {
        return res.status(400).send("パスワードは6文字以上である必要があります");
      }

      // Update environment variable
      process.env.ADMIN_PASSWORD = newPassword;

      res.json({ 
        success: true,
        message: "パスワードが再設定されました"
      });
    } catch (error) {
      console.error("Error in password reset:", error);
      res.status(500).send("パスワードの再設定中にエラーが発生しました");
    }
  });

  app.post("/api/admin/recover", async (req, res) => {
    try {
      const { answer } = req.body;
      const [settings] = await db
        .select()
        .from(adminSettings)
        .limit(1);

      if (!settings) {
        return res.status(404).send("セキュリティ設定が見つかりません");
      }

      if (answer.toLowerCase() !== settings.security_answer.toLowerCase()) {
        return res.status(401).send("回答が正しくありません");
      }

      // Generate a new random password
      const newPassword = Math.random().toString(36).slice(-8);

      // Update environment variable (Note: This is temporary, in production you'd want to use a more secure method)
      process.env.ADMIN_PASSWORD = newPassword;

      res.json({ 
        success: true,
        message: "パスワードがリセットされました",
        newPassword
      });
    } catch (error) {
      console.error("Error in password recovery:", error);
      res.status(500).send("パスワードの再設定中にエラーが発生しました");
    }
  });


  app.post("/api/admin/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).send("ファイルがアップロードされていません");
      }

      const workbook = XLSX.read(req.file.buffer);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet, { header: 'A' }) as any[];

      // Delete existing reviews
      await db.delete(reviews);

      // Skip header row and process each review
      const processedReviews = data.slice(1).map(row => {
        const ratings = {
          estimate_response: Number(row['F']) || 0,
          communication: Number(row['H']) || 0,
          smooth: Number(row['I']) || 0,
          price: Number(row['G']) || 0,
          quality: Number(row['K']) || 0,
          packaging: Number(row['J']) || 0,
          repeat: Number(row['E']) || 0,
        };

        // Calculate overall rating as average of all ratings
        const ratingValues = Object.values(ratings);
        const overall = ratingValues.reduce((a, b) => a + b, 0) / ratingValues.length;

        return {
          ...ratings,
          overall,
          comment: row['M'] || "",
        };
      });

      // Insert new reviews
      await db.insert(reviews).values(processedReviews);

      res.json({ success: true, count: processedReviews.length });
    } catch (error) {
      console.error("Excel processing error:", error);
      res.status(500).send("Excelファイルの処理中にエラーが発生しました");
    }
  });

  app.get("/api/reviews", async (_req, res) => {
    try {
      const reviewsData = await db.select().from(reviews).orderBy(desc(reviews.id));

      // Transform the data to match the frontend expected format
      const transformedReviews = reviewsData.map(review => ({
        ratings: {
          overall: Number(review.overall),
          estimateResponse: Number(review.estimate_response),
          communication: Number(review.communication),
          smooth: Number(review.smooth),
          price: Number(review.price),
          quality: Number(review.quality),
          packaging: Number(review.packaging),
          repeat: Number(review.repeat),
        },
        comment: review.comment || "",
      }));

      res.json(transformedReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).send("レビューの取得中にエラーが発生しました");
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}