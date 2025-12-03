// === Import dependencies ===
import "dotenv/config";
import express from "express";
import cors from "cors";
import sql from "./db.js";

// === Set up Express app ===
const app = express();
const PORT = process.env.PORT || 3000;

// === Middleware ===
app.use(cors());
app.use(express.json());

// === API Endpoints ===
app.get("/", async (req, res) => {
  res.json({ message: "Server is running!" });
});

// Get all users (musicians and non-musicians merges sammen til et samlet array) 
app.get("/api/users", async (req, res) => {
  try {
    const musicians = await sql`
      SELECT 
        m.musician_id as id,
        CONCAT(m.first_name, ' ', m.last_name) as name,
        m.location,
        'musician' as user_type
      FROM musician m
    `;
    
    const nonMusicians = await sql`
      SELECT 
        n.not_a_musician_id as id,
        n.company_name as name,
        n.location,
        'not_a_musician' as user_type
      FROM not_a_musician n
    `;
    
    const allUsers = [...musicians, ...nonMusicians];
    res.json(allUsers);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Create a new thread
app.post("/api/threads", async (req, res) => {
  try {
    const { userId1, userId2, nameUser1, nameUser2 } = req.body;
    
    // Check if a thread already exists between these users
    const existingThread = await sql`
      SELECT * FROM Threads
      WHERE (user_id1 = ${userId1}::uuid AND user_id2 = ${userId2}::uuid)
         OR (user_id1 = ${userId2}::uuid AND user_id2 = ${userId1}::uuid)
      LIMIT 1
    `;
    
    if (existingThread.length > 0) {
      return res.json(existingThread[0]);
    }
    
    // Create new thread
    const newThread = await sql`
      INSERT INTO Threads (user_id1, user_id2, name_user1, name_user2)
      VALUES (${userId1}::uuid, ${userId2}::uuid, ${nameUser1}, ${nameUser2})
      RETURNING *
    `;
    
    res.json(newThread[0]);
  } catch (err) {
    console.error("Error creating thread:", err);
    res.status(500).json({ error: "Failed to create thread" });
  }
});

// Get all threads for a specific user
app.get("/api/threads/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    
    const threads = await sql`
      SELECT 
        t.id,
        t.user_id1,
        t.user_id2,
        t.name_user1,
        t.name_user2,
        CASE 
          WHEN t.user_id1 = ${userId}::uuid THEN t.name_user2
          ELSE t.name_user1
        END as other_user_name,
        CASE 
          WHEN t.user_id1 = ${userId}::uuid THEN t.user_id2
          ELSE t.user_id1
        END as other_user_id,
        m.content as last_message,
        m.created_at as last_message_time
      FROM Threads t
      LEFT JOIN LATERAL (
        SELECT content, created_at
        FROM Messages
        WHERE thread_id = t.id
        ORDER BY created_at DESC
        LIMIT 1
      ) m ON true
      WHERE t.user_id1 = ${userId}::uuid OR t.user_id2 = ${userId}::uuid
      ORDER BY m.created_at DESC NULLS LAST
    `;
    
    res.json(threads);
  } catch (error) {
    console.error("Error fetching threads:", error);
    res.status(500).json({ error: "Failed to fetch threads" });
  }
});

// Get all messages for a specific thread
app.get("/api/threads/:threadId/messages", async (req, res) => {
  try {
    const { threadId } = req.params;
    
    const messages = await sql`
      SELECT 
        m.id,
        m.content,
        m.created_at,
        m.user_id,
        m.thread_id
      FROM Messages m
      WHERE m.thread_id = ${threadId}::uuid
      ORDER BY m.created_at ASC
    `;
    
    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// Get thread details
app.get("/api/threads/:threadId/details", async (req, res) => {
  try {
    const { threadId } = req.params;
    
    const thread = await sql`
      SELECT 
        id,
        user_id1,
        user_id2,
        name_user1,
        name_user2
      FROM Threads
      WHERE id = ${threadId}::uuid
    `;
    
    if (thread.length === 0) {
      return res.status(404).json({ error: "Thread not found" });
    }
    
    res.json(thread[0]);
  } catch (error) {
    console.error("Error fetching thread details:", error);
    res.status(500).json({ error: "Failed to fetch thread details" });
  }
});

// Post a new message to a thread
app.post("/api/threads/:threadId/messages", async (req, res) => {
  try {
    const { threadId } = req.params;
    const { content, userId } = req.body;
    
    if (!content || !userId) {
      return res.status(400).json({ error: "Content and userId are required" });
    }
    
    const newMessage = await sql`
      INSERT INTO Messages (content, user_id, thread_id)
      VALUES (${content}, ${userId}::uuid, ${threadId}::uuid)
      RETURNING id, content, created_at, user_id, thread_id
    `;
    
    res.status(201).json(newMessage[0]);
  } catch (error) {
    console.error("Error creating message:", error);
    res.status(500).json({ error: "Failed to create message" });
  }
});

// === Start the server ===
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
