import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

function ViewStory() {
  const { id, tot } = useParams();
  const navigate = useNavigate();

  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔁 REDIRECT LOGIC (SAFE)
  useEffect(() => {
    if (Number(id) > Number(tot) || Number(id) <= 0) {
      navigate("/");
    }
  }, [id, tot, navigate]);

  // 📦 FETCH STORY (SAFE)
  useEffect(() => {
    setLoading(true);

    fetch("http://localhost:3001/story")
      .then(res => res.json())
      .then(data => {
        const foundStory = data.find(
          item => String(item.id) === String(id)
        );

        setStory(foundStory);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  // ⏳ LOADING STATE
  if (loading) {
    return <div>Loading story...</div>;
  }

  // ❌ STORY NOT FOUND
  if (!story) {
    return <div>Story not found</div>;
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 gap-3">

      {/* LEFT ARROW */}
      <Link to={`/story/${Number(id) - 1}/${tot}`}>
        <i className="bi bi-arrow-left-circle-fill fs-1"></i>
      </Link>

      {/* STORY IMAGE */}
      <img
        src={story.image}
        alt="story"
        className="img"
        // style={{ maxHeight: "100vh" }}
/>

      {/* RIGHT ARROW */}
      <Link to={`/story/${Number(id) + 1}/${tot}`}>
        <i className="bi bi-arrow-right-circle-fill fs-1"></i>
      </Link>

    </div>
  );
}

export default ViewStory;
