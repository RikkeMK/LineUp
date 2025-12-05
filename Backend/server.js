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

// GET /api/users/:id/notes
// Retrieves all notes associated with a specific user by their UUID from the notes table.
// Validates the ID format before querying the database.
// Returns the notes if found, otherwise returns an empty array.
app.get("/api/users/:id/notes", async (req, res) => {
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

    // Get notes from notes table
    const notes = await sql`
      SELECT *
      FROM notes
      WHERE user_id = ${id}
      ORDER BY created_at DESC
    `;

    // Get comments for each note
    for (const note of notes) {
      const comments = await sql`
        SELECT *
        FROM comments
        WHERE note_owner = ${note.id}
        ORDER BY created_at ASC
      `;
      note.comments = comments;
      note.comment_count = comments.length;

      // Kan vi tilføjes likes til notes tabellen? Kan se vi har glemt det
      note.likes = note.likes || 0;
    }

    return res.status(200).json({
      notes: notes,
    });
  } catch (error) {
    console.error("Error fetching notes:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// GET /api/notes/:noteId/comments
// Retrieves all comments associated with a specific note by its ID from the comments table.
// Validates the note ID format before querying the database.
// Returns the comments if found, otherwise returns an empty array.
app.get("/api/notes/:noteId/comments", async (req, res) => {
  try {
    const { noteId } = req.params;

    // Validate UUID format
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(noteId)) {
      return res.status(400).json({
        error: "Invalid note ID format",
      });
    }

    // Get comments with reply count and user info
    const comments = await sql`
      SELECT *,
      COUNT(replies.id) AS reply_count
      FROM comments
      LEFT JOIN replies ON replies.comment_id = comments.id
      WHERE comments.note_owner = ${noteId}
      GROUP BY comments.id
      ORDER BY comments.created_at ASC
    `;

    // Enhance comments with user information
    const enhancedComments = await Promise.all(
      comments.map(async (comment) => {
        // Get user type and profile info
        const [user] = await sql`
          SELECT u.user_type
          FROM users u
          WHERE u.user_id = ${comment.user_owner}
        `;

        let userName = "Unknown User";
        let userImage = "/users/default.png";

        if (user) {
          if (user.user_type === "musician") {
            const [musician] = await sql`
              SELECT first_name, last_name, profile_picture_url
              FROM musician
              WHERE musician_id = ${comment.user_owner}
            `;
            if (musician) {
              userName = `${musician.first_name} ${musician.last_name}`;
              userImage =
                musician.profile_picture_url ||
                `/users/${musician.first_name}.png`;
            }
          } else if (user.user_type === "not_a_musician") {
            const [notAMusician] = await sql`
              SELECT company_name, profile_image
              FROM not_a_musician
              WHERE not_a_musician_id = ${comment.user_owner}
            `;
            if (notAMusician) {
              userName = notAMusician.company_name;
              userImage = notAMusician.profile_image || "/users/default.png";
            }
          }
        }

        return {
          ...comment,
          userName,
          userImage,
        };
      })
    );

    return res.status(200).json({
      comments: enhancedComments,
    });
  } catch (error) {
    console.error("Error fetching comments:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// GET /api/comments/:commentId/replies
// Retrieves all replies associated with a specific comment by its ID from the replies table.
app.get("/api/comments/:commentId/replies", async (req, res) => {
  try {
    const { commentId } = req.params;

    // Validate UUID format
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(commentId)) {
      return res.status(400).json({
        error: "Invalid comment ID format",
      });
    }

    // Get replies for the comment
    const replies = await sql`
      SELECT *
      FROM replies
      WHERE comment_id = ${commentId}
      ORDER BY created_at ASC
    `;

    // Ensure likes are included for each reply
    const repliesWithLikes = replies.map((reply) => ({
      ...reply,
      likes: reply.likes || 0,
    }));

    return res.status(200).json({
      replies: repliesWithLikes,
    });
  } catch (error) {
    console.error("Error fetching replies:", error);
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
