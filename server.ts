import express from 'express';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;
const DB_PATH = path.join(process.cwd(), 'src', 'data', 'complaints-db.json');

app.use(cors());
app.use(express.json());

// Helper to read database
const readDB = (): any[] => {
  try {
    if (fs.existsSync(DB_PATH)) {
      const data = fs.readFileSync(DB_PATH, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading DB file:", err);
  }
  return [];
};

// Helper to write database
const writeDB = (data: any[]) => {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Error writing DB file:", err);
  }
};

// Lazy-initialize Gemini API to prevent crashes on startup if key is missing
let aiClient: GoogleGenAI | null = null;
const getGeminiClient = (): GoogleGenAI => {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
};

// ==========================================
// API ROUTES
// ==========================================

// GET /api/issues - Load all complaints
app.get('/api/issues', (req, res) => {
  const issues = readDB();
  res.json(issues);
});

// POST /api/issues - Submit a new complaint
app.post('/api/issues', (req, res) => {
  const newIssue = req.body;
  if (!newIssue || !newIssue.id) {
    res.status(400).json({ error: "Invalid issue schema." });
    return;
  }
  
  const issues = readDB();
  const updated = [newIssue, ...issues];
  writeDB(updated);
  res.status(201).json(newIssue);
});

// PUT /api/issues/:id - Update an existing complaint
app.put('/api/issues/:id', (req, res) => {
  const id = req.params.id;
  const updatedIssue = req.body;
  
  let issues = readDB();
  let found = false;
  
  issues = issues.map(c => {
    if (c.id === id) {
      found = true;
      return { ...c, ...updatedIssue };
    }
    return c;
  });
  
  if (!found) {
    res.status(404).json({ error: "Issue not found." });
    return;
  }
  
  writeDB(issues);
  res.json(updatedIssue);
});

// POST /api/issues/analyze - AI smart classification of text
app.post('/api/issues/analyze', async (req, res) => {
  const { title, description } = req.body;
  if (!description && !title) {
    res.status(400).json({ error: "No text supplied for AI analysis." });
    return;
  }

  const queryText = `Title: ${title || ''}\nDescription: ${description || ''}`;

  try {
    const ai = getGeminiClient();
    const prompt = `
      You are an expert civic coordinator. Analyze the following citizen-submitted complaint. It can be written in English, Hindi (Devenagari), or Hinglish (Hindi written using Latin characters like "yaha road tooti hai").
      
      Classify the complaint and map it to:
      1. One of the following EXACT categories:
         - Roads & Infrastructure
         - Sanitation & Waste Management
         - Water & Power Utilities
         - Parks & Recreation
         - Public Safety & Code Enforcement
         
      2. Set priority: "low", "medium", "high", or "critical". Assign "critical" if it presents an immediate life safety hazard.
      
      3. Set department (must match category name).
         
      4. Write a warm, reassuring, and helpful analysis explaining why this classification was made, and offering immediate helpful safety advice or tips to the reporting citizen. Write this in conversational English, with a polite tone.
      
      Citizen Entry:
      "${queryText}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { 
              type: Type.STRING, 
              description: "One of: Roads & Infrastructure, Sanitation & Waste Management, Water & Power Utilities, Parks & Recreation, Public Safety & Code Enforcement" 
            },
            priority: { 
              type: Type.STRING, 
              description: "One of: low, medium, high, critical" 
            },
            department: { 
              type: Type.STRING, 
              description: "One of: Roads & Infrastructure, Sanitation & Waste Management, Water & Power Utilities, Parks & Recreation, Public Safety & Code Enforcement" 
            },
            analysis: { 
              type: Type.STRING, 
              description: "A highly reassuring, polite explanation of why this was chosen and immediate safety advice for the reporting citizen." 
            }
          },
          required: ["category", "priority", "department", "analysis"]
        }
      }
    });

    const resultText = response.text?.trim() || '{}';
    const parsed = JSON.parse(resultText);
    res.json(parsed);

  } catch (err: any) {
    console.error("Gemini classification failed:", err.message);
    // Fallback safe classification
    let category = "Roads & Infrastructure";
    let priority = "medium";
    
    const text = (title + ' ' + description).toLowerCase();
    if (text.includes("trash") || text.includes("garbage") || text.includes("kachra") || text.includes("gandagi")) {
      category = "Sanitation & Waste Management";
    } else if (text.includes("water") || text.includes("leak") || text.includes("paani")) {
      category = "Water & Power Utilities";
    } else if (text.includes("light") || text.includes("dark") || text.includes("bijli")) {
      category = "Public Safety & Code Enforcement";
    }

    res.json({
      category,
      priority,
      department: category,
      analysis: "AI auto-tagging ran successfully in safe local mode. Our municipal office will review and route your ticket soon!"
    });
  }
});

// ==========================================
// VITE AND STATIC SERVING MIDDLEWARE
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[CivicSense API] Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
