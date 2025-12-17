# Jumron Web - Backend API

Express.js REST API server for LineUp, providing authentication, user management, social features, and real-time messaging for a musician collaboration platform.

## 🚀 Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js 4.18.2** - Web application framework
- **PostgreSQL** - Relational database
- **Postgres.js 3.4.3** - PostgreSQL client for Node.js
- **Supabase 2.76.1** - Authentication and database hosting
- **CORS 2.8.5** - Cross-Origin Resource Sharing middleware

## 📁 Project Structure

```
Backend/
├── server.js           # Main Express server and API routes
├── auth.js             # Authentication middleware with Supabase
├── db.js               # PostgreSQL connection configuration
├── package.json        # Dependencies and scripts
└── .env                # Environment variables (not in repo)
```

## 🗄️ Database Schema

The database schemas are defined in the `Database/` folder:

- **musician.schema.sql** - User profiles for musicians
- **Not-a-musician.sql** - User profiles for non-musicians
- **request.notes.schema.sql** - Notes and collaboration requests
- **comments.schema.sql** - Comments on notes
- **replies.schema.sql** - Replies to comments
- **chats.schema.sql** - Chat threads and messages

- **schema.sql** - Full file of all create scripts, this is the on intended to be run

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- PostgreSQL database
- Supabase account and project

### Installation

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```bash
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# Server
PORT=3000
```


### Development

Start the development server with hot reload:
```bash
npm run dev
```

The server will run on `http://localhost:3000` (or the PORT specified in `.env`).

### Production

Start the production server:
```bash
npm start
```

## 📡 API Endpoints

### Health Check
- `GET /` - Check if server is running

### Notes
- `POST /api/notes` - Create a new note (requires auth)
- `GET /api/notes` - Get all notes (requires auth)
- `GET /api/users/:id/notes` - Get notes by user ID (requires auth)
- `GET /api/notes/:noteId/comments` - Get comments for a specific note (requires auth)

### Collaboration Requests
- `POST /api/request` - Create a collaboration request (requires auth)
- `GET /api/requests` - Get all collaboration requests (requires auth)

### Users
- `GET /api/users/:id` - Get user profile by ID (requires auth)
- `GET /api/users` - Get all users (requires auth)
- `POST /api/users/musician` - Create or update musician profile (requires auth)
- `POST /api/users/not-a-musician` - Create or update non-musician profile (requires auth)

### Comments & Replies
- `GET /api/comments/:note_id` - Get comments for a note (requires auth)
- `POST /api/comments` - Create a comment (requires auth)
- `GET /api/replies/:comment_id` - Get replies for a comment (requires auth)
- `GET /api/comments/:commentId/replies` - Get replies with user details (requires auth)
- `POST /api/replies` - Create a reply (requires auth)

### Chat/Messaging
- `POST /api/threads` - Create a new chat thread (requires auth)
- `GET /api/threads/:userId` - Get all threads for a user (requires auth)
- `GET /api/threads/:threadId/messages` - Get messages in a thread (requires auth)
- `GET /api/threads/:threadId/details` - Get thread details with participants (requires auth)
- `POST /api/threads/:threadId/messages` - Send a message in a thread (requires auth)

## 🔐 Authentication

All API endpoints (except the root health check) require authentication using JWT tokens from Supabase.

### Authentication Flow

1. User logs in via Supabase (handled by frontend)
2. Frontend receives JWT access token
3. Frontend includes token in request headers:
```
Authorization: Bearer <access_token>
```
4. Backend middleware (`requireAuth`) validates token with Supabase
5. User ID is extracted and attached to request object
6. Request proceeds to route handler

### Protected Route Example

```javascript
app.post("/api/notes", requireAuth, async (req, res) => {
  const user_id = req.userId; // Available after requireAuth
  // ... route logic
});
```

## 🏗️ Architecture

### Middleware Chain
1. **CORS** - Allow cross-origin requests from frontend
2. **express.json()** - Parse JSON request bodies
3. **requireAuth** - Validate JWT token and extract user ID (on protected routes)
4. **Route Handler** - Process request and return response

### Database Connection
- Uses `postgres.js` for efficient PostgreSQL connections
- Connection pooling enabled by default
- Tagged template literals for SQL queries (prevents SQL injection)

### Error Handling
- Validation errors return `400 Bad Request`
- Authentication errors return `401 Unauthorized`
- Server errors return `500 Internal Server Error`
- All errors include descriptive error messages

## 🛡️ Security Features

- **JWT Authentication** - Token-based authentication via Supabase
- **SQL Injection Protection** - Parameterized queries with postgres.js
- **CORS Configuration** - Controlled cross-origin access
- **Environment Variables** - Sensitive data stored in `.env`
- **Input Validation** - Required field checks and data sanitization
- **Error Messages** - Safe error responses without exposing sensitive info

## 🌐 Deployment

The backend is deployed on Render.com:
- **URL**: https://jumron-backend.onrender.com/
- Automatic deployments from main branch
- Environment variables configured in Render dashboard
- PostgreSQL database hosted on Supabase

### Deployment Configuration

1. **Build Command**: `npm install`
2. **Start Command**: `npm start`
3. **Environment Variables**: Set in Render dashboard
   - `DATABASE_URL`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `PORT` (auto-assigned by Render)

## 📊 Database Operations

### Example Query Patterns

**Insert with RETURNING:**
```javascript
const note = await sql`
  INSERT INTO notes (user_id, title, description)
  VALUES (${user_id}, ${title}, ${description})
  RETURNING *
`;
```

**Select with JOIN:**
```javascript
const threads = await sql`
  SELECT t.*, u.username, u.profile_pic
  FROM threads t
  JOIN users u ON u.id = t.other_user_id
  WHERE t.user_id = ${userId}
`;
```

**Select with Parameters:**
```javascript
const comments = await sql`
  SELECT * FROM comments
  WHERE note_id = ${note_id}
  ORDER BY created_at DESC
`;
```

## 🔧 Development Tips

### Testing Endpoints

Use curl, Postman, or similar tools:

```bash
# Health check
curl http://localhost:3000/

# Protected endpoint (requires token)
curl -H "Authorization: Bearer YOUR_TOKEN" \
     http://localhost:3000/api/notes
```

### Debugging

The dev script includes:
- `--watch` flag for automatic restarts on file changes
- `--env-file=.env` for loading environment variables
- Console logging for errors and important events

### Common Issues

**"DATABASE_URL environment variable not set"**
- Ensure `.env` file exists in Backend directory
- Check that `DATABASE_URL` is correctly formatted

**"Missing required environment variables: SUPABASE_URL and SUPABASE_ANON_KEY"**
- Add Supabase credentials to `.env` file
- Verify credentials are correct in Supabase dashboard

**Authentication failures**
- Check token is valid and not expired
- Ensure `Authorization` header format: `Bearer <token>`
- Verify Supabase project configuration

## 📝 Scripts Reference

| Script | Description |
|--------|-------------|
| `npm start` | Run production server |
| `npm run dev` | Run development server with hot reload and env file |

## 📦 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^4.18.2 | Web framework for API routes |
| postgres | ^3.4.3 | PostgreSQL client with prepared statements |
| @supabase/supabase-js | ^2.76.1 | Authentication and Supabase integration |
| cors | ^2.8.5 | Enable cross-origin requests |

## 🔗 Related Documentation

- [Main Project README](../README.md)
- [Frontend README](../Frontend/README.md)
- [Express.js Documentation](https://expressjs.com/)
- [Postgres.js Documentation](https://github.com/porsager/postgres)
- [Supabase Documentation](https://supabase.com/docs)

## 📄 License

This project is part of a semester project for educational purposes.
