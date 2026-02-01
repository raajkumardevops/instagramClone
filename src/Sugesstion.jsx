import axios from 'axios';
import React, { use } from 'react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Sugesstion() {
 const[Profiles, setProfile] =useState(null)

 const navigate = useNavigate();

 const[Suggestions, setSuggestions] =useState([])

 useEffect(() => {
    fetch("http://localhost:3001/profile")
    .then(data => data.json())
    .then(data => setProfile(data))
    .catch(err=>console.log(err))

    fetch("http://localhost:3001/suggestions")
    .then(data => data.json())
    .then(data => setSuggestions(data))
    .catch(err=>console.log(err))
 },[])


 const handlefollow = async(userId,username,profilePic)=>{
  axios.post('http://localhost:3001/follower',{"id":userId,"username":username,"profilePic":profilePic})
  .then(alert("followed"))
  .catch(err => console.log(err))

 }

   return (
    <div className="suggestion-container position-fixed end-0 vh-100">
      <div className="d-flex align-items-center mb-4 suggestion-item" onClick={()=>navigate('/profile')}>
        {Profiles && <img src={Profiles.profilePic} />}
        <h6 className="text-white">{Profiles?.username}</h6>
        <span className="text-primary ms-auto">Switch</span>
      </div>

      <div className="d-flex mb-3">
        <h6 className="text-secondary">Follow Suggestions</h6>
        <b className="text-white ms-auto">See All</b>
      </div>

      {Suggestions.length > 0 ? (
        Suggestions.map(user => (
          <div key={user.id} className="suggestion-item">
            <img src={user.profilePic} />
            <h6 className="text-white">{user.username}</h6>
            <a onClick={()=>handlefollow(user.id, user.username, user.profilePic)}>Follow</a>
          </div>
        ))
      ) : (
        <p className="text-secondary text-center">Loading suggestions...</p>
      )}
    </div>
  );
}

export default Sugesstion