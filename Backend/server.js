// === Import dependencies ===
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
      paid_opp = null,
      location,
    } = req.body;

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
