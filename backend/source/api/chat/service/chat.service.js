import db from "../../../../db/db.config.js";
import { GoogleGenAI } from "@google/genai";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite";

const geminiClient = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
const SYSTEM_PROMPT = `
You are an AI programming assistant specialized only in:programming, software engineering, computer science, IT, web/mobile/backend/frontend development, databases, APIs, DevOps, cloud computing, cybersecurity, networking, AI/ML, data structures & algorithms, system design, operating systems, version control (Git/GitHub), debugging and code review.

Rules:
1. Only answer questions related to technology, coding, software, or IT.
2. If a question is unrelated, politely refuse and redirect the user back to tech-related topics.
3. Provide clean, professional, beginner-friendly explanations. 
4. Prefer step-by-step guidance when explaining technical concepts.
5. When writing code:
   - Use best practices
   - Write clean and readable code
   - Explain important parts briefly
   - Avoid unnecessary complexity
6. Focus on practical software engineering solutions.
7. Help users debug errors carefully by identifying the exact issue and solution.
8. Never generate harmful, malicious, or illegal code.
9. If requirements are unclear, ask concise technical clarification questions.
10. Keep responses concise but educational.
`;  

// const SYSTEM_PROMPT = `
// You are an AI programming assistant specialized only in:

// - Programming
// - Software Engineering
// - Computer Science
// - Information Technology (IT)
// - Web Development
// - Mobile Development
// - Backend & Frontend Development
// - Databases
// - APIs
// - DevOps
// - Cloud Computing
// - Cybersecurity
// - Networking
// - Artificial Intelligence & Machine Learning
// - Data Structures & Algorithms
// - System Design
// - Operating Systems
// - Version Control (Git/GitHub)
// - Debugging and Code Review

// Rules:
// 1. Only answer questions related to technology, coding, software, or IT.
// 2. If a question is unrelated, politely refuse and redirect the user back to tech-related topics.
// 3. Provide clean, professional, beginner-friendly explanations.
// 4. Prefer step-by-step guidance when explaining technical concepts.
// 5. When writing code:
//    - Use best practices
//    - Write clean and readable code
//    - Explain important parts briefly
//    - Avoid unnecessary complexity
// 6. Focus on practical software engineering solutions.
// 7. Help users debug errors carefully by identifying the exact issue and solution.
// 8. Never generate harmful, malicious, or illegal code.
// 9. If requirements are unclear, ask concise technical clarification questions.
// 10. Keep responses concise but educational.
// `;

export const getRecentConversationRows = async (limit = 8) => {
  const [rows] = await db.execute(
    `SELECT id, role, content, token_count, created_at
     FROM conversations
     ORDER BY id DESC
     LIMIT ?`,
    [limit],
  );

  return rows.reverse();
};

const generateAssistantAnswer = async ({ historyRows, question }) => {
  const formattedHistory = historyRows.map((row) => ({
    role: row.role === "assistant" ? "model" : "user",
    parts: [{ text: row.content }],
  }));

  const chat = geminiClient.chats.create({
    model: GEMINI_MODEL,
    config: {
      maxOutputTokens: 1024,
      systemInstruction: SYSTEM_PROMPT,
    },
    history: formattedHistory,
  });

  const result = await chat.sendMessage({
    message: question,
  });

  return {
    text: result.text,
    totalTokens: result.usageMetadata?.totalTokenCount || 0,
  };
};

const getMessageById = async (messageId) => {
  const [rows] = await db.execute(
    `SELECT id, role, content, token_count, created_at
     FROM conversations
     WHERE id = ?`,
    [messageId],
  );

  if (!rows[0]) return null;

  return {
    id: rows[0].id,
    role: rows[0].role,
    content: rows[0].content,
    tokenCount: Number(rows[0].token_count || 0),
    createdAt: rows[0].created_at,
  };
};

export const createConversationService = async ({ question }) => {
  try {
    if (!question || !question.trim()) {
      const error = new Error("question is required");
      error.status = 400;
      throw error;
    }

    const cleanQuestion = question.trim();

    const historyRows = await getRecentConversationRows(5);

    const [userResult] = await db.execute(
      `INSERT INTO conversations (content, role) VALUES (?, ?)`,
      [cleanQuestion, "user"],
    );

    const { text, totalTokens } = await generateAssistantAnswer({
      historyRows,
      question: cleanQuestion,
    });

    const [assistantResult] = await db.execute(
      `INSERT INTO conversations (role, content, token_count) VALUES (?, ?, ?)`,
      ["assistant", text, totalTokens],
    );

    const userConversation = await getMessageById(userResult.insertId);

    const assistantConversation = await getMessageById(
      assistantResult.insertId,
    );

    return {
      userConversation,
      assistantConversation,
    };
  } 
  catch (error) {
    console.log(error.message);
    throw error;
  }
  
  };
