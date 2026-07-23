import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";

function Page() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);

  useEffect(() => {
    const fetchPage = async () => {
      const res = await api.get(`/content/${slug}`);
      setPage(res.data.data);
    };

    fetchPage();
  }, [slug]);

  if (!page) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "30px" }}>
      <h1>{page.title}</h1>

      {page.blocks.map((block) => {
        if (block.type === "header") {
          return <h2 key={block._id}>{block.data.text}</h2>;
        }

        if (block.type === "paragraph") {
          return <p key={block._id}>{block.data.text}</p>;
        }

        return null;
      })}
    </div>
  );
}

export default Page;