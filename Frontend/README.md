# Jumron Web - Frontend

A modern React-based web application built with React Router v7 and Vite, featuring a social platform for musicians to collaborate, share notes, stories, and connect through chat.

## 🚀 Tech Stack

- **React 19.1.1** - Modern UI library with latest features
- **React Router v7.9.2** - File-based routing with nested layouts and loaders
- **Vite 7.1.7** - Lightning-fast build tool and dev server
- **Supabase 2.87.1** - Authentication and backend services
- **Framer Motion 12.23.26** - Animation library for smooth transitions
- **React Icons 5.5.0** - Comprehensive icon library
- **CSS Modules** - Component-scoped styling

## 📁 Project Structure

```
Frontend/
├── app/
│   ├── root.jsx              # Root layout component
│   ├── routes.js             # Route configuration
│   ├── app.css               # Global styles
│   ├── components/           # Reusable UI components
│   │   ├── bottom-nav/       # Bottom navigation bar
│   │   ├── top-nav/          # Top navigation bar
│   │   ├── home/             # Home page components (collabs, notes, stories)
│   │   ├── profile/          # Profile page components
│   │   ├── create-page/      # Content creation components
│   │   └── edit-profile/     # Profile editing components
│   ├── context/              # React context providers
│   │   └── AuthContext.jsx   # Authentication state management
│   ├── lib/                  # Utility functions
│   │   ├── apiFetch.js       # API request helper
│   │   ├── authLoader.js     # Route authentication loader
│   │   └── supabase.js       # Supabase client configuration
│   ├── routes/               # Page components
│   │   ├── home.jsx          # Home feed
│   │   ├── profile.jsx       # User profile
│   │   ├── create-page.jsx   # Content creation page
│   │   ├── edit-profile.jsx  # Profile editor
│   │   ├── login.jsx         # Login page
│   │   ├── register.jsx      # Registration page
│   │   ├── intro.jsx         # Intro/onboarding page
│   │   └── chats/            # Chat feature
│   │       ├── chats.jsx           # Chat list
│   │       ├── chat-thread.jsx     # Individual chat view
│   │       └── chats.layout.jsx    # Chat layout wrapper
│   └── welcome/              # Welcome page
├── public/                   # Static assets
│   ├── artists/              # Artist images
│   ├── icons/                # App icons
│   ├── post-images/          # User-uploaded images
│   └── users/                # User profile pictures
├── build/                    # Production build output
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── react-router.config.js    # React Router configuration
└── Dockerfile                # Docker container configuration
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Supabase account and project (for authentication and database)

### Installation

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (create `.env` file if needed):
```bash
# Supabase configuration
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in terminal).

### Building for Production

Build the application:
```bash
npm run build
```

The production-ready files will be in the `build/` directory.

### Running Production Build

Start the production server:
```bash
npm start
```

### Type Checking

Run TypeScript type checking:
```bash
npm run typecheck
```

## 🏗️ Architecture & Key Features

### Routing
- **File-based routing** powered by React Router v7
- **Nested layouts** for consistent UI structure
- **Protected routes** using `authLoader` for authentication checks
- Route configuration in [app/routes.js](app/routes.js)

### Authentication
- Supabase authentication integration
- JWT token-based session management
- Protected routes with automatic redirects

### State Management
- Component-level state with React hooks
- Loader functions for server-side data fetching

### Styling Approach
- **Tailwind CSS** for utility-first styling
- **CSS Modules** for component-scoped styles
- **CSS Variables** for design tokens and theming
- Responsive design with mobile-first approach

### API Integration
- Centralized API fetching via [app/lib/apiFetch.js](app/lib/apiFetch.js)
- Error handling and token management
- RESTful API communication with backend

### Key Features
- 📝 **Notes Feed** - Share musical notes and ideas
- 📖 **Stories** - Post and read musician stories
- 💬 **Real-time Chat** - Connect with other musicians
- 🤝 **Collaboration Requests** - Find and request collaborations
- 👤 **User Profiles** - Customizable musician profiles
- 💬 **Comments & Replies** - Engage with content
- 🎨 **Create Content** - Tabs for creating notes, stories, and requests

## 🧩 Component Overview

### Navigation Components
- **TopNav** - Primary navigation bar with user actions
- **BottomNav** - Mobile-friendly bottom navigation

### Home Components
- **collab-preview** - Preview collaboration requests
- **notes** - Display and interact with notes
- **stories** - Show story cards
- **comments/replies** - Nested comment system

### Profile Components
- **ProfileCard** - User profile header
- **AboutSection** - User bio and details
- **NotesFeed** - User's posted notes

### Create Page
- **Tabs** - Switch between content types
- **Note/Request/Story** - Individual creation forms

## 🔐 Authentication Flow

1. User accesses protected route
2. `authLoader` checks for valid session
3. If authenticated, load page data
4. If not, redirect to login
6. Access granted to protected resources

## 🌐 Deployment

The frontend is deployed on Render.com:
- **URL**: https://jumron-web.onrender.com
- Automatic deployments from main branch
- Environment variables configured in Render dashboard

## 📦 Docker Support

Build Docker image:
```bash
docker build -t jumron-frontend .
```

Run container:
```bash
docker run -p 3000:3000 jumron-frontend
```

## 📝 Scripts Reference

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run typecheck` | Run TypeScript type checking |

## 🔗 Related Documentation

- [Main Project README](../README.md)
- [Backend README](../Backend/README.md)
- [React Router Documentation](https://reactrouter.com/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Supabase Documentation](https://supabase.com/docs)

## 📄 License

This project is part of a semester project for educational purposes.
