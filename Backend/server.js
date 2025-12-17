// === Import dependencies ===
import express from "express";
import cors from "cors";
import sql from "./db.js";
import { requireAuth } from "./auth.js";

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

// === POST NOTES ===
// -- POST /api/notes
// -- Creates new notes in the database.
app.post("/api/notes", requireAuth, async (req, res) => {
  try {
    // Pulls id from requireAuth middleware
    const user_id = req.userId;
    const { people, title, description, media, tags = [] } = req.body;

    // Required
    if (!title || !description) {
      return res.status(400).json({
        error: "Title and description are required.",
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

// === POST REQUESTS ===
// -- POST /api/request
// -- Creates new requests in the database.
app.post("/api/request", requireAuth, async (req, res) => {
  try {
    // Pulls id from requireAuth middleware
    const user_id = req.userId;
    const {
      title,
      description,
      media,
      genres = [],
      paid_opp,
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

// GET /api/users/:id
// Retrieves a user by their UUID from the users table.
// Validates the ID format before querying the database.
// Returns the user if found, otherwise returns a 404 "User not found".
app.get("/api/users/:id", requireAuth, async (req, res) => {
  //Could pull user ID from req.userId instead of params to get own profile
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
app.post("/api/users/musician", requireAuth, async (req, res) => {
  //could pull user ID from req.userId instead of body to ensure correct user
  try {
    const {
      user_id,
      first_name,
      last_name,
      phone_number,
      birth_date,
      location,
      wants = [],
    } = req.body;

    // Validate required fields
    if (!user_id) {
      return res.status(400).json({
        error: "user_id is required",
      });
    }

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

    // Create user in users table with provided user_id from Supabase
    const [user] = await sql`
      INSERT INTO users (user_id, user_type)
      VALUES (${user_id}, 'musician')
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
        ${user_id},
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
app.post("/api/users/not-a-musician", requireAuth, async (req, res) => {
  //could pull user ID from req.userId instead of body to ensure correct user
  try {
    const {
      user_id,
      company_name,
      phone_number,
      remote,
      location,
      wants = [],
    } = req.body;

    // Validate required fields
    if (!user_id) {
      return res.status(400).json({
        error: "user_id is required",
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
        ${typeof remote === "boolean" ? remote : null},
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

// === HOMEPAGE COMMENT GET ENDPOINT ===
// GET /api/comments/:note_id
// Retrieves all comments for a specific note.
// Returns comments ordered by creation date (newest first).
app.get("/api/comments/:note_id", requireAuth, async (req, res) => {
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

// === HOMEPAGE REPLIES GET ENDPOINT ===

// GET /api/replies/:comment_id
// Retrieves all replies for a specific comment.
// Returns replies ordered by creation date (newest first).
app.get("/api/replies/:comment_id", requireAuth, async (req, res) => {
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

// === HOMEPAGE NOTES GET ENDPOINT ===
// GET /api/notes
// Retrieves all notes for the home page feed.
// Returns notes ordered by creation date (newest first).
app.get("/api/notes", requireAuth, async (req, res) => {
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

// === HOMEPAGE REQUESTS GET ENDPOINT ===

// GET /api/requests
// Retrieves all collaboration requests.
// Returns requests ordered by creation date (newest first).
// Can be used for both the home page preview and the full requests page.
app.get("/api/requests", requireAuth, async (req, res) => {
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

// GET /api/users/:id/notes
// Retrieves all notes associated with a specific user by their UUID from the notes table.
// Validates the ID format before querying the database.
// Returns the notes if found, otherwise returns an empty array.
app.get("/api/users/:id/notes", requireAuth, async (req, res) => {
  //could pull user ID from req.userId instead of params to get own notes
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
app.get("/api/notes/:noteId/comments", requireAuth, async (req, res) => {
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
app.get("/api/comments/:commentId/replies", requireAuth, async (req, res) => {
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

// - Get all users (musicians and non-musicians)
app.get("/api/users", requireAuth, async (req, res) => {
  try {
    const musicians = await sql`
      SELECT 
        m.musician_id as id,
        CONCAT(m.first_name, ' ', m.last_name) as name,
        m.location,
        m.profile_picture_url,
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

// - Create a new thread
app.post("/api/threads", requireAuth, async (req, res) => {
  //could pull user ID from req.userId instead of body to ensure correct user
  // (getting the logged in user's ID and the other user's ID from the body)
  try {
    const { userId1, userId2, nameUser1, nameUser2 } = req.body;

    // - Check if thread already exists between these users
    const existingThread = await sql`
      SELECT * FROM Threads
      WHERE (user_id1 = ${userId1}::uuid AND user_id2 = ${userId2}::uuid)
         OR (user_id1 = ${userId2}::uuid AND user_id2 = ${userId1}::uuid)
      LIMIT 1
    `;

    if (existingThread.length > 0) {
      return res.json(existingThread[0]);
    }

    // - Create new thread
    const newThread = await sql`
      INSERT INTO Threads (user_id1, user_id2, Name_user1, Name_user2)
      VALUES (${userId1}::uuid, ${userId2}::uuid, ${nameUser1}, ${nameUser2})
      RETURNING *
    `;

    res.json(newThread[0]);
  } catch (err) {
    console.error("Error creating thread:", err);
    res.status(500).json({ error: "Failed to create thread" });
  }
});

// - Get all threads for a specific user
app.get("/api/threads/:userId", requireAuth, async (req, res) => {
  //could pull user ID from req.userId instead of params to get own threads
  try {
    const { userId } = req.params;

    const threads = await sql`
      SELECT 
        t.id,
        t.user_id1,
        t.user_id2,
        t.Name_user1,
        t.Name_user2,
        CASE 
          WHEN t.user_id1 = ${userId}::uuid THEN t.Name_user2
          ELSE t.Name_user1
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

// - Get all messages for a specific thread
app.get("/api/threads/:threadId/messages", requireAuth, async (req, res) => {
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

// - Get thread details
app.get("/api/threads/:threadId/details", requireAuth, async (req, res) => {
  try {
    const { threadId } = req.params;

    const thread = await sql`
      SELECT 
        id,
        user_id1,
        user_id2,
        Name_user1,
        Name_user2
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

// - Post a new message to a thread
app.post("/api/threads/:threadId/messages", requireAuth, async (req, res) => {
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
