import React from 'react'
import { useNavigate } from 'react-router-dom'


function Sidebar() {
  const navigate = useNavigate();
  return (
    <div className="position-fixed vh-100 sidebar ">
      
      <img className="insta-logo m-4" src="/assets/Instagram-name.png" alt="Instagram"  />

      <div className="m-1 ">
    
      <div className="sidebar-item"><i className="bi bi-house me-2"></i> Home</div>
      <div className="sidebar-item"><i className="bi bi-search me-2"></i> Search</div>
      <div className="sidebar-item"><i className="bi bi-compass me-2 "></i> Explore</div>
      <div className="sidebar-item"><i className="bi bi-play-circle me-2"></i> Reels</div>
      <div className="sidebar-item"><i className="bi bi-envelope me-2"></i> Messages</div>
      <div className="sidebar-item"><i className="bi bi-bell me-2"></i> Notifications</div>
      <div className="sidebar-item"><i className="bi bi-plus-square me-2"></i> Create</div>
      <div className="sidebar-item" onClick={()=>navigate('/profile')}><i className="bi bi-person-circle me-2"></i> Profile</div>

      <div className="sidebar-item mt-4"><i className="bi bi-threads me-2"></i> Threads</div>
      <div className="sidebar-item"><i className="bi bi-list me-2"></i> More</div>

      </div>
    </div>
  );
}

export default Sidebar