import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("chats", "routes/chats.jsx", [
    route(":threadId", "routes/chat-thread.jsx"),
  ]),
];
