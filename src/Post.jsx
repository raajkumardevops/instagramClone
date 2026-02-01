import React from 'react'
import { useEffect, useState } from 'react'

function Post() {
  
    const[posts, setPosts] = useState([])
   
useEffect(() => {
    fetch("http://localhost:3001/posts")
    .then((data ) => data.json())
    .then((data) => setPosts(data))
    .catch((err) => console.log(err))

}, [])


  return (
    <div className="d-flex flex-column align-items-center justify-content-center mt-4">
      {posts.length > 0 ? (
        posts.map(post => (
          <div key={post.id} className="post-card">
            
            {/* Header */}
            <div className="d-flex align-items-center mb-2">
              <img src={post.profilePic} className="dp rounded-circle" alt="dp"/>
              <h5 className="m-0">{post.username}</h5>
            </div>

            {/* Post Image */}
            <img src={post.image} className="post-image rounded-3" alt="post"/>

            {/* Actions */}
            <div className="d-flex align-items-center post-actions mt-2">
              <i className="bi bi-heart"></i>
              <i className="bi bi-chat-dots"></i>
              <i className="bi bi-send"></i>
            </div>

            {/* Likes */}
            <div className="fw-semibold mt-1 ps-1">{post.likes} Likes</div>

            {/* Caption */}
            <p className="post-caption mt-1"><b>{post.username}</b> {post.caption}</p>

          </div>
        ))
      ) : (
        <p className="text-secondary">Loading posts...</p>
      )}
    </div>
  );
}

export default Post