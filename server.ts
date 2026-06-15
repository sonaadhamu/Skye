import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Contact form endpoint
  app.post('/api/submit', async (req, res) => {
    try {
      const { name, email, call, whatsapp, service, message } = req.body;

      // 1. Post to Webhook (e.g. Google Sheets via Google Apps Script or Zapier)
      const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL || "https://script.google.com/macros/s/AKfycbzWJ0VgDuYtHVVGmlkw1OoOUonLGVtImtnq_Xteqgp4Ixy_w9_SSA6BWEbX9yIEr_5QTQ/exec";
      if (webhookUrl) {
        try {
          // Send payload matching the keys used in your Apps Script: 
          // data.name, data.email, data.phone, data.whatsapp, data.serviceRequired, data.message
          const sheetPayload = {
            name: name || "",
            email: email || "",
            phone: call || "",
            whatsapp: whatsapp || "",
            serviceRequired: service || "",
            message: message || ""
          };

          await fetch(webhookUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(sheetPayload)
          });
          
          console.log('Successfully posted to Google Sheets webhook.');
        } catch (webhookErr) {
          console.error('Error posting to webhook:', webhookErr);
          // Non-fatal error, we can still proceed
        }
      } else {
        console.warn('GOOGLE_SHEETS_WEBHOOK_URL is not set. Skipping sheet update.');
      }

      // Send Response
      res.json({ success: true, sentViaServer: true });
    } catch (error: any) {
      console.error('Error in /api/submit:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
