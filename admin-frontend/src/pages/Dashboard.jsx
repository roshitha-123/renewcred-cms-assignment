import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

function Dashboard() {
  const navigate = useNavigate();
  const [pages, setPages] = useState([]);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const res = await api.get("/content");
      setPages(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };
  const deletePage = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this page?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/content/${id}`);

    alert("Page Deleted Successfully");

    fetchPages();
  } catch (err) {
    alert(err.response?.data?.message || "Delete Failed");
  }
};

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>RenewCred CMS Dashboard</h1>

      <h2>Welcome Admin 🎉</h2>

      <button onClick={() => navigate("/create-page")}>
        ➕ Create New Page
      </button>

      <button
        style={{ marginLeft: "20px" }}
        onClick={logout}
      >
        Logout
      </button>

      <hr />

      <h2>Existing Pages</h2>

      {pages.map((page) => (
        <div
          key={page._id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <h3>{page.title}</h3>

          <p>
            <b>Slug:</b> {page.slug}
          </p>

                <button onClick={() => navigate(`/edit/${page._id}`)}>
                    Edit
                </button>

                <button
                    style={{ marginLeft: "10px" }}
                    onClick={() => deletePage(page._id)}
                    >
                    Delete
            </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;