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

// === NOTES ENDPOINT ===
// -- POST /api/notes
// -- Creates new notes in the database.
app.post("/api/notes", async (req, res) => {
  try {
    // Temporary hardcoded user_id
    const user_id = "11111111-1111-1111-1111-111111111111";
    const { people = null, title, description, media, tags = [] } = req.body;

    // Required
    if (!title || !description) {
      return res.status(400).json({
        error: "Title, description, and location are required.",
      });
    }

    // Validate
    if (title.trim().length === 0) {
      return res.status(400).json({ error: "Title cannot be empty." });
    }
    if (description.trim().length === 0) {
      return res.status(400).json({ error: "Description cannot be empty." });
    }

    // -- Create request
    const note = await sql`
      INSERT INTO notes (user_id, people, title, description, media, tags)
      VALUES (${user_id}, ${people}, ${title}, ${description}, ${media}, ${tags})
      RETURNING *
    `;

    res.json(note[0]);
  } catch (error) {
    console.log("Error creating note:", error);
    res.status(500).json({ error: "Failed to create note" });
  }
});

// === REQUESTS ENDPOINT ===
// -- POST /api/request
// -- Creates new requests in the database.
app.post("/api/request", async (req, res) => {
  try {
    // Temporary hardcoded user_id
    const user_id = "11111111-1111-1111-1111-111111111111";
    const {
      title,
      description,
      media,
      genres = [],
      paid_opp,
      location,
    } = req.body;
    
    // Validate required fields
    if (!user_id) {
      return res.status(400).json({ 
        error: "user_id is required" 
      });
    }
    
    // Validate company name (basic length check)
    if (
      company_name &&
      (company_name.length < 2 || company_name.length > 100)
    ) {
      return res.status(400).json({
        error: "Company name must be between 2 and 100 characters",
      });
    }

    // Validate phone number format (basic validation)
    if (phone_number && !/^[\d\s\-\+\(\)]{10,15}$/.test(phone_number)) {
      return res.status(400).json({
        error: "Invalid phone number format",
      });
    }

    // Validate location (basic length check)
    if (location && (location.length < 2 || location.length > 100)) {
      return res.status(400).json({
        error: "Location must be between 2 and 100 characters",
      });
    }
    
    // Create user in users table with provided user_id from Supabase
    const [user] = await sql`
      INSERT INTO users (user_id, user_type)
      VALUES (${user_id}, 'not_a_musician')
      RETURNING user_id, user_type
    `;

    // Create not_a_musician profile
    const [notAMusician] = await sql`
      INSERT INTO not_a_musician (
        not_a_musician_id,
        company_name,
        phone_number,
        remote,
        location,
        wants
      ) VALUES (
        ${user_id},
        ${company_name || null},
        ${phone_number || null},
        ${typeof remote === 'boolean' ? remote : null},
        ${location || null},
        ${wants}
      )
      RETURNING *
    `;

    return res.status(201).json({
      message: "Not-a-musician user created successfully",
      user: user,
      profile: notAMusician,
    });
  } catch (error) {
    console.error("Error creating not-a-musician user:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// === REQUESTS ENDPOINT ===

// GET /api/requests
// Retrieves all collaboration requests.
// Returns requests ordered by creation date (newest first).
// Can be used for both the home page preview and the full requests page.
app.get("/api/requests", async (req, res) => {
  try {
    const requests = await sql`
      SELECT * FROM requests
      ORDER BY created_at DESC
    `;

    return res.status(200).json(requests);
  } catch (error) {
    console.error("Error fetching requests:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// === NOTES ENDPOINT ===

// GET /api/notes
// Retrieves all notes for the home page feed.
// Returns notes ordered by creation date (newest first).
app.get("/api/notes", async (req, res) => {
  try {
    const notes = await sql`
      SELECT * FROM notes
      ORDER BY created_at DESC
    `;

    return res.status(200).json(notes);
  } catch (error) {
    console.error("Error fetching notes:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// === REPLIES ENDPOINT ===

// GET /api/replies/:comment_id
// Retrieves all replies for a specific comment.
// Returns replies ordered by creation date (newest first).
app.get("/api/replies/:comment_id", async (req, res) => {
  try {
    const { comment_id } = req.params;

    // Validate UUID format
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(comment_id)) {
      return res.status(400).json({
        error: "Invalid comment ID format",
      });
    }

    const replies = await sql`
      SELECT * FROM replies
      WHERE comment_id = ${comment_id}
      ORDER BY created_at DESC
    `;

    return res.status(200).json(replies);
  } catch (error) {
    console.error("Error fetching replies:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// === COMMENTS ENDPOINT ===

    // Require
    if (!title || !description || !location) {
      return res.status(400).json({
        error: "Title, description, and location are required.",
      });
    }

    // Validate
    if (title.trim().length === 0) {
      return res.status(400).json({ error: "Title cannot be empty." });
    }
    if (description.trim().length === 0) {
      return res.status(400).json({ error: "Description cannot be empty." });
    }
    if (location.trim().length === 0) {
      return res.status(400).json({ error: "Location cannot be empty." });
    }

    // -- Create request
    const request = await sql`
      INSERT INTO requests (user_id, title, description, media, genres, location, paid_opp)
      VALUES (${user_id}, ${title}, ${description}, ${media}, ${genres}, ${location}, ${paid_opp})
      RETURNING *
    `;

    res.json(request[0]);
  } catch (error) {
    console.log("Error creating request:", error);
    res.status(500).json({ error: "Failed to create request" });
  }
});

// === Start the server ===
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
