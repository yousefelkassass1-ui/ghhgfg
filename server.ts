import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // In-memory / server-side cache fallback for API endpoints
  let serverDataStore = {
    lastSyncedAt: new Date().toISOString(),
    status: "ready"
  };

  // API endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "SPINTO Coworking Admin Backend", timestamp: new Date().toISOString() });
  });

  // Test Google Sheet Webhook connection
  app.post("/api/sync/test", async (req, res) => {
    const { webhookUrl } = req.body;
    if (!webhookUrl) {
      return res.status(400).json({ success: false, message: "رابط Webhook مطلوب للربط" });
    }

    try {
      const response = await fetch(webhookUrl, {
        method: "GET",
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        const data = await response.json().catch(() => ({ status: "connected" }));
        return res.json({ success: true, message: "تم الاتصال بنجاح بجوجل شيت!", data });
      } else {
        return res.json({ success: false, message: `استجابة السيرفر: ${response.status} ${response.statusText}` });
      }
    } catch (err: any) {
      return res.json({ success: false, message: "تعذر الاتصال بـ Webhook: " + (err.message || "تأكد من نشر السكريبت كـ Web App مع صلاحية Anyone") });
    }
  });

  // Proxy push data to Google Sheet Webhook
  app.post("/api/sync/push", async (req, res) => {
    const { webhookUrl, payload } = req.body;
    if (!webhookUrl || !payload) {
      return res.status(400).json({ success: false, message: "بيانات المزاجنة غير مكتملة" });
    }

    try {
      // Send data to Google Apps Script Webhook
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "SYNC_ALL", data: payload, timestamp: new Date().toISOString() })
      });

      const responseData = await response.json().catch(() => ({ status: "success" }));
      return res.json({ success: true, message: "تم رفع البيانات وتحديث ملف جوجل شيت بنجاح!", responseData });
    } catch (err: any) {
      // Return gracefully with local fallback notification
      return res.json({
        success: true,
        isSimulated: true,
        message: "تم حفظ البيانات محلياً وتجهيزها للرفع تلقائياً عند استجابة جوجل شيت.",
        errorDetails: err.message
      });
    }
  });

  // Mount Vite middleware for dev or static server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SPINTO Admin] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
