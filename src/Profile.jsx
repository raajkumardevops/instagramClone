import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [followers, setFollowers] = useState([]);
  const [unfollowed, setUnfollowed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3001/profile")
      .then(res => setProfile(res.data))
      .catch(err => console.log(err));

    axios.get("http://localhost:3001/follower")
      .then(res => setFollowers(res.data))
      .catch(err => console.log(err));
  }, [unfollowed]);

  const handleChange = (e) => {
    setProfile(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleUpdate = () => {
    axios.put("http://localhost:3001/profile", profile)
      .then(() => alert("Profile Updated"))
      .catch(err => console.log(err));
  };

  const handleUnfollow = (id) => {
    axios.delete(`http://localhost:3001/follower/${id}`)
      .then(() => {
        alert("Unfollowed");
        setUnfollowed(prev => !prev);
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center bg-black text-white min-vh-100">

      {/* Profile Section */}
      <div className="text-center mb-4">
        {profile ? (
          <>
            <img
              src={profile.profilePic}
              alt="profile"
              className="rounded-circle border border-secondary"
              onClick={() => navigate("/")}
              width="110"
              height="110"
              style={{ objectFit: "cover" }}
            />

            <h4 className="mt-3 fw-bold">{profile.username}</h4>

            <div className="d-flex flex-column align-items-center mt-3">
              <input
                type="text"
                name="username"
                value={profile.username}
                className="form-control my-2 rounded-3 text-center"
                style={{ maxWidth: "380px" }}
                onChange={handleChange}
              />

              <input
                type="text"
                name="profilePic"
                value={profile.profilePic}
                className="form-control my-2 rounded-3 text-center"
                style={{ maxWidth: "380px" }}
                onChange={handleChange}
              />

              <button
                className="btn btn-primary mt-2 rounded-3 fw-semibold"
                style={{ width: "380px", maxWidth: "100%" }}
                onClick={handleUpdate}
              >
                Update Profile
              </button>
            </div>
          </>
        ) : (
          <p className="text-secondary">Loading profile...</p>
        )}
      </div>

      {/* Followers Section */}
      <div className="w-100 px-3" style={{ maxWidth: "460px" }}>
        <h6 className="text-secondary text-uppercase small">Followers</h6>
        <hr className="border-secondary"/>

        {followers.length > 0 ? (
          followers.map(user => (
            <div
              key={user.id}
              className="d-flex align-items-center bg-dark bg-opacity-25 rounded-3 p-2 my-2"
            >
              <img
                src={user.profilePic}
                alt="dp"
                className="rounded-circle me-3 border border-secondary"
                width="44"
                height="44"
                style={{ objectFit: "cover" }}
              />

              <span className="fw-medium">{user.username}</span>

              <button
                className="btn btn-sm btn-outline-secondary ms-auto rounded-3 px-3"
                onClick={() => handleUnfollow(user.id)}
              >
                Unfollow
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-secondary small">No followers yet</p>
        )}
      </div>

    </div>
  );
}

export default Profile;
