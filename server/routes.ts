import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import * as XLSX from "xlsx";

const upload = multer({ storage: multer.memoryStorage() });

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

let reviews: Review[] = [];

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

  app.post("/api/admin/upload", upload.single("file"), (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).send("ファイルがアップロードされていません");
      }

      const workbook = XLSX.read(req.file.buffer);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet, { header: 'A' }) as any[];

      // Skip header row
      reviews = data.slice(1).map(row => {
        const ratings = {
          estimateResponse: Number(row['F']) || 0,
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
          ratings: {
            ...ratings,
            overall,
          },
          comment: row['M'] || "",
        };
      });

      res.json({ success: true, count: reviews.length });
    } catch (error) {
      console.error("Excel processing error:", error);
      res.status(500).send("Excelファイルの処理中にエラーが発生しました");
    }
  });

  app.get("/api/reviews", (_req, res) => {
    res.json(reviews);
  });

  const httpServer = createServer(app);
  return httpServer;
}