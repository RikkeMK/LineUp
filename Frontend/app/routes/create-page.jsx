import CreateNote from "../components/create-page/Note.jsx";
import CreateStory from "../components/create-page/Story.jsx";
import CreateRequest from "../components/create-page/Request.jsx";

export default function CreatePage() {
  return (
    <section>
      <CreateNote />
      <CreateRequest />
      <CreateStory />
    </section>
  );
}
