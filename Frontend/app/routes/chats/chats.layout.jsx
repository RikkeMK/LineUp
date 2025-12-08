import { Outlet } from "react-router";
import styles from "./chats.layout.module.css";

export default function ChatsLayout() {
  return (
    <div className={styles.chatsLayout}>
      <Outlet />
    </div>
  );
}
