import { useState } from "react";
import api from "../utils/api";

function CreatePage() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");

  const createPage = async (e) => {
    e.preventDefault();

    try {
      await api.post("/content", {
        title,
        slug,
        blocks: [
          {
            type: "header",
            data: {
              text: title,
            },
            order: 1,
          },
        ],
      });

      alert("Page Created Successfully");

      setTitle("");
      setSlug("");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Create New Page</h2>

      <form onSubmit={createPage}>
        <input
          placeholder="Page Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />

        <br /><br />

        <button>Create Page</button>
      </form>
    </div>
  );
}

export default CreatePage;