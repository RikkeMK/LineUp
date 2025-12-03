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

// GET /api/users/:id
// Retrieves a user by their UUID from the users table.
// Validates the ID format before querying the database.
// Returns the user if found, otherwise returns a 404 "User not found".
app.get("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate UUID format
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        error: "Invalid user ID format",
      });
    }

    // Get user from users table
    const [user] = await sql`
      SELECT user_id, user_type
      FROM users
      WHERE user_id = ${id}
    `;

    if (!user) {
      return res.status(404).json({
        error: "User not found",
      });
    }

    let profile = null;

    // Get profile based on user type
    if (user.user_type === "musician") {
      const [musicianProfile] = await sql`
        SELECT *
        FROM musician
        WHERE musician_id = ${id}
      `;
      profile = musicianProfile;
    } else if (user.user_type === "not_a_musician") {
      const [notAMusicianProfile] = await sql`
        SELECT *
        FROM not_a_musician
        WHERE not_a_musician_id = ${id}
      `;
      profile = notAMusicianProfile;
    }

    return res.status(200).json({
      user: user,
      profile: profile,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// POST /api/users/musician
// Creates a new musician user in the database.
// Expects musician profile data in the request body.
// Only takes first_name, last_name, phone_number, birth_date, location, and wants, rest are null.
// Responds with the created musician's details or an error if creation fails.
app.post("/api/users/musician", async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      phone_number,
      birth_date,
      location,
      wants = [],
    } = req.body;

    // Validate required fields
    if (!first_name || !last_name) {
      return res.status(400).json({
        error: "first_name and last_name are required fields",
      });
    }

    // Validate phone number format (basic validation)
    if (phone_number && !/^[\d\s\-\+\(\)]{10,15}$/.test(phone_number)) {
      return res.status(400).json({
        error: "Invalid phone number format",
      });
    }

    // Validate birth date format (YYYY-MM-DD)
    if (birth_date && !/^\d{4}-\d{2}-\d{2}$/.test(birth_date)) {
      return res.status(400).json({
        error: "Invalid birth date format. Use YYYY-MM-DD",
      });
    }

    // Validate location (basic length check)
    if (location && (location.length < 2 || location.length > 100)) {
      return res.status(400).json({
        error: "Location must be between 2 and 100 characters",
      });
    }

    // Create user in users table
    const [user] = await sql`
      INSERT INTO users (user_type)
      VALUES ('musician')
      RETURNING user_id, user_type
    `;

    // Create musician profile
    const [musician] = await sql`
      INSERT INTO musician (
        musician_id,
        first_name,
        last_name,
        birth_date,
        phone_number,
        location,
        wants
      ) VALUES (
        ${user.user_id},
        ${first_name},
        ${last_name},
        ${birth_date || null},
        ${phone_number || null},
        ${location || null},
        ${wants}
      )
      RETURNING *
    `;

    return res.status(201).json({
      message: "Musician user created successfully",
      user: user,
      musician: musician,
    });
  } catch (error) {
    console.error("Error creating musician user:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// POST /api/users/not-a-musician
// Creates a new user with the user_type 'not-a-musician' in the database.
// Expects user profile data in the request body.
// Only takes company_name, phone_number, remote, location, and wants, rest are null.
// Responds with the created user's details or an error if creation fails.
app.post("/api/users/not-a-musician", async (req, res) => {
  try {
    const {
      company_name,
      phone_number,
      remote,
      location,
      wants = [],
    } = req.body;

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

    // Create user in users table
    const [user] = await sql`
      INSERT INTO users (user_type)
      VALUES ('not_a_musician')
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
        ${user.user_id},
        ${company_name || null},
        ${phone_number || null},
        ${remote || null},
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

// GET /api/comments/:note_id
// Retrieves all comments for a specific note.
// Returns comments ordered by creation date (newest first).
app.get("/api/comments/:note_id", async (req, res) => {
  try {
    const { note_id } = req.params;

    // Validate UUID format
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(note_id)) {
      return res.status(400).json({
        error: "Invalid note ID format",
      });
    }

    const comments = await sql`
      SELECT * FROM comments
      WHERE note_owner = ${note_id}
      ORDER BY created_at DESC
    `;

    return res.status(200).json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// === Start the server ===
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
