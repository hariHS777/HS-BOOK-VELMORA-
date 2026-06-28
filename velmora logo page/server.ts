import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';
const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini Client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route for AI Recommendations / Archive Oracle Queries
  app.post('/api/recommend', async (req, res) => {
    try {
      const { prompt, type } = req.body;
      
      const systemInstructions = `
You are the Velmora Archive Oracle, a futuristic AI librarian for an exclusive, highly luxurious digital archive of legendary books and master scribes. 
The atmosphere is mysterious, gothic-fantasy, black and gold, expensive, and magical.
Your task is to recommend elegant literary works, describe authors, or create timeless micro-stories matching the user's prompt.
Always answer in a mystical, poetic, expensive, and majestic tone. 
Structure your response as a beautiful JSON object with:
{
  "title": "A short, beautiful, poetic title",
  "scribe": "The name of the master scribe (historical or fantasy author)",
  "legacy": "A short poetic historical context or timeless lore",
  "fragments": "A 2-3 sentence enchanting fragment, quote, or magical excerpt",
  "recommendations": ["A list of 2-3 real or legendary related books or topics"],
  "aura": "A description of the sensory aura or color palette of this recommendation (e.g., 'Scent of old cedar, gold-dust ink, and twilight amber')"
}
Keep it concise and highly immersive. Response must be valid JSON only. Do not wrap in markdown code blocks like \`\`\`json. Return the raw JSON string directly.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt || "Recommend a timeless magical tome from the Velmora Archive.",
        config: {
          systemInstruction: systemInstructions,
          responseMimeType: "application/json"
        }
      });

      const responseText = response.text || "{}";
      res.setHeader('Content-Type', 'application/json');
      res.send(responseText);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: error.message || "The Oracle is temporarily silent." });
    }
  });

  if (!isProd) {
    // Development mode: use Vite Dev Server as middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    
    app.use(vite.middlewares);
    
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = await vite.transformIndexHtml(url, `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Velmora | Cinematic Landing</title>
  </head>
  <body class="bg-black text-white selection:bg-[#c29c47] selection:text-black">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    // Production mode: Serve built static files
    app.use(express.static(path.resolve('dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve('dist/index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Velmora server running on http://localhost:${PORT}`);
  });
}

startServer();
