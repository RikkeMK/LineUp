import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("profile", "routes/profile.jsx"),
  route("register", "routes/register.jsx"),
  route("create", "routes/create-page.jsx"),
  route("login", "routes/login.jsx"),
  route("intro", "routes/intro.jsx"),
];
