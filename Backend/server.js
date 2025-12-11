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

// === Start the server ===
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
