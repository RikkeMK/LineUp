import { index, route, layout } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  layout("routes/chats/chats.layout.jsx", [
    route("chats", "routes/chats/chats.jsx", [
      route(":threadId", "routes/chats/chat-thread.jsx"),
    ]),
  ]),
];
