import React from 'react'
import Sidebar from './Sidebar.jsx';
import Feed from './Feed.jsx';
import Sugesstion from './Sugesstion.jsx';
      

function App() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div style={{ marginLeft: "18%", marginRight: "28%", width: "100%" }}>
        <Feed />
      </div>
      <Sugesstion />
    </div>
  );
}

export default App

// json-server --watch data/db.json --port 3000