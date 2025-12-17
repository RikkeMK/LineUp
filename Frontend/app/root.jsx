import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import "./app.css";
import "./routes/login.css";
import "./routes/register.css";
import "./components/create-page/create-page.css";
import TopNav from "./components/top-nav/top-nav";
import BottomNav from "./components/bottom-nav/bottom-nav";
import { AuthProvider } from "./context/AuthContext";

export const links = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const location = useLocation();
  const isOnboardingPage = ["/", "/login", "/register"].includes(
    location.pathname
  );
  const isChatThread = location.pathname.match(/^\/chats\/[^\/]+$/);

  return (
    <AuthProvider>
      {!isOnboardingPage && <TopNav />}
      <div
        style={{
          paddingTop: isOnboardingPage ? "0" : "60px",
          paddingBottom: isOnboardingPage ? "0" : isChatThread ? "0" : "80px",
          height: isChatThread ? "calc(100vh - 60px)" : undefined,
        }}
      >
        <Outlet />
      </div>
      {!isOnboardingPage && <BottomNav />}
    </AuthProvider>
  );
}

export function ErrorBoundary({ error }) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
