import Stories from "../components/home/stories";
import CollabPreview from "../components/home/collab-preview";
import Notes from "../components/home/notes";

export default function Home() {
  return (
    <div>
      <Stories />
      <CollabPreview />
      <Notes />
    </div>
  );
}
