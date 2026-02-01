import React from 'react'
import Stories from './Stories.jsx'
import Post from './Post.jsx'

function Feed() {
  return (
    <>
      <div className="feed-animate">
          <div><Stories /></div>
          <div><Post /></div>
      </div>
    </>
  )
}

export default Feed