import Tabs from "../components/create-page/Tabs.jsx";
import { requireAuth } from "../lib/authLoader";

export async function clientLoader() {
  await requireAuth();
  return null;
}

export default function CreatePage() {
  return (
    <main className="create-page-main">
      <Tabs />
    </main>
  );
}
