import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("profile", "routes/profile.jsx"),
  route("create", "routes/create-page.jsx"),
];

