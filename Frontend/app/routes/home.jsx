import Stories from "../components/home/stories";
import CollabPreview from "../components/home/collab-preview";
import Notes from "../components/home/notes";
import { requireAuth } from "../lib/authLoader";

export async function clientLoader() {
  await requireAuth();
  return null;
}

export default function Home() {
  return (
    <div>
      <Stories />
      <CollabPreview />
      <Notes />
    </div>
  );
}
