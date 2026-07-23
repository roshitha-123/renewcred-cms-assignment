import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";

function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const res = await api.get("/content");

      const page = res.data.data.find((p) => p._id === id);

      if (page) {
        setTitle(page.title);
        setSlug(page.slug);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const updatePage = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/content/${id}`, {
        title,
        slug,
      });

      alert("Page Updated Successfully");

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Update Failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Edit Page</h1>

      <form onSubmit={updatePage}>
        <input
          type="text"
          placeholder="Page Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Update Page</button>
      </form>
    </div>
  );
}

export default EditPage;