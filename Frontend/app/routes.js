import { index, route, layout } from "@react-router/dev/routes";

export default [
  index("routes/intro.jsx"),
  route("home", "routes/home.jsx"),
  route("profile", "routes/profile.jsx"),
  route("register", "routes/register.jsx"),
  route("create", "routes/create-page.jsx"),
  route("login", "routes/login.jsx"),
  route("edit-profile", "routes/edit-profile.jsx"),
  layout("routes/chats/chats.layout.jsx", [
    route("chats", "routes/chats/chats.jsx", [
      route(":threadId", "routes/chats/chat-thread.jsx"),
    ]),
  ]),
];
