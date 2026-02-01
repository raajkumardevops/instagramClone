import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Stories() {
  const [Stories, setStories] = useState([]);

  const navigate = useNavigate();

  let tot = 0;

  useEffect(() => {
    fetch("http://localhost:3001/story")
      .then(data => data.json())
      .then(data => setStories(data))
      .catch(err => console.log(err));
  }, []);

 return (
  <div className="stories-wrapper">
    {Stories.length > 0 ? (
      Stories.map(story => (
        <div
          key={story.id}
          className="story-item d-flex flex-column align-items-center"
          onClick={() => navigate(`/story/${story.id}/${Stories.length}`)}  // 👈 tot fixed
        >
          <div className="gradient-border">
            <img src={story.profilePic} alt={story.username} className="story-dp" />
          </div>
          <div className="story-name">{story.username}</div>
        </div>
      ))
    ) : (
      <p className="text-secondary text-center w-100">Loading stories...</p>
    )}
  </div>
);
}
export default Stories;
